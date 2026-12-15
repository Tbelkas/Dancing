import { Component, ElementRef, EventEmitter, Input, OnDestroy, Output, ViewChild, effect, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CameraLayout, CameraService } from '../../../core/services/camera.service';

/**
 * Your own camera, beside the instructor's video (or ghosted over it), with an
 * optional delayed replay so you can watch back what you just did without stopping.
 *
 * The stream itself belongs to CameraService — this is the surface that renders it,
 * plus the one piece of machinery it owns outright: the delay loop.
 *
 * ### How the delay works
 * A continuous N-second-behind feed isn't something the web platform gives you.
 * MediaRecorder chunks can't be replayed independently (only the first carries the
 * container header), and a frame ring-buffer costs tens of MB for a few seconds. So
 * the delay runs in cycles: record N seconds, then play that clip on loop while the
 * next N seconds record. You're always watching the window that just finished —
 * which is what the delayed mirrors in dance studios do.
 */
@Component({
  selector: 'app-camera-pane',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './camera-pane.component.html',
  styleUrls: ['./camera-pane.component.css'],
  // Overlay mode lifts the whole host out of the layout and onto the video, so the
  // player's frame keeps its single-column shape underneath.
  host: { '[class.is-overlay]': 'isOverlay' }
})
export class CameraPaneComponent implements OnDestroy {
  /** Resolved by the host player — it also styles its own frame to match. */
  @Input() layout: CameraLayout = 'side';
  /** The host forces the layout (rotated local video can't split), so don't offer the switch. */
  @Input() layoutLocked = false;
  /**
   * Whether the stage is currently fullscreen. In fullscreen the player's tool row is off
   * screen and a default player's only other chrome lives inside the embed's iframe — so
   * this bar becomes the one visible way back out, and grows a button for it.
   */
  @Input() isFullscreen = false;
  /** null for players that don't supply a choreography loop to the camera. */
  @Input() loopDelayAvailable: boolean | null = null;
  /** Elapsed time in the current pass, measured in seconds of recorded camera footage. */
  @Input() loopElapsed?: () => number;
  /** Asks the host player to leave fullscreen. */
  @Output() exitFullscreen = new EventEmitter<void>();
  @Output() loopDelayChange = new EventEmitter<boolean>();

  readonly camera = inject(CameraService);

  @ViewChild('camEl', { static: true }) camEl!: ElementRef<HTMLVideoElement>;
  @ViewChild('replayEl', { static: true }) replayEl!: ElementRef<HTMLVideoElement>;

  /** True once the first delayed clip is ready; until then the live feed stays up. */
  readonly showingReplay = signal(false);
  /** Set when the browser has no MediaRecorder to give us. */
  readonly delayUnavailable = signal(false);
  readonly loopDelay = signal(false);
  settingsOpen = signal(false);

  private recorder: MediaRecorder | null = null;
  private cycleTimer: ReturnType<typeof setTimeout> | null = null;
  private replayUrl: string | null = null;
  /** A stopped recorder can still deliver its final chunk after the mode changes. */
  private recordingSession = 0;
  private loopPlaybackPaused = true;
  private loopReplayReady = false;
  private replayStartOffset = 0;

  constructor() {
    // Attach the live stream to the <video>. srcObject isn't bindable in a template —
    // it takes an object, not an attribute string — so it's assigned here.
    effect(() => {
      const stream = this.camera.stream();
      const el = this.camEl?.nativeElement;
      if (!el) return;
      el.srcObject = stream;
      if (stream) void el.play().catch(() => { /* autoplay is muted, so this is rare */ });
    });

    // Start or stop the delay loop when either the stream or the delay setting changes.
    // Writes signals (the replay is a side-effecting resource this effect owns), hence
    // allowSignalWrites.
    effect(() => {
      const stream = this.camera.stream();
      const seconds = this.camera.delaySeconds();
      const loopDelay = this.loopDelay();
      this.stopDelay();
      this.delayUnavailable.set(false);
      if (!stream || (!loopDelay && seconds <= 0)) return;
      if (!this.camera.delaySupported) {
        this.delayUnavailable.set(true);
        return;
      }
      if (!loopDelay) this.startDelay(stream, seconds);
    }, { allowSignalWrites: true });
  }

  ngOnDestroy(): void {
    this.stopDelay();
  }

  get isOverlay(): boolean {
    return this.layout === 'overlay';
  }

  /** Cameras are only worth offering a choice between when there's more than one. */
  get showDevicePicker(): boolean {
    return this.camera.devices().length > 1;
  }

  /** Label for a camera; browsers leave it blank until permission has been granted. */
  deviceLabel(device: MediaDeviceInfo, index: number): string {
    return device.label || `Camera ${index + 1}`;
  }

  setLayout(layout: CameraLayout): void {
    this.camera.setLayout(layout);
  }

  onDeviceChange(deviceId: string): void {
    void this.camera.switchDevice(deviceId);
  }

  /** Clicking the armed delay preset again returns to the live feed. */
  toggleDelay(seconds: number): void {
    const alreadySelected = !this.loopDelay() && this.camera.delaySeconds() === seconds;
    this.setLoopDelay(false);
    this.camera.setDelay(alreadySelected ? 0 : seconds);
  }

  setLoopDelay(active: boolean): void {
    if (this.loopDelay() === active) return;
    if (active && (!this.loopDelayAvailable || !this.camera.delaySupported || this.camera.status() !== 'on')) return;
    this.stopDelay();
    this.loopDelay.set(active);
    this.loopDelayChange.emit(active);
  }

  close(): void {
    this.setLoopDelay(false);
    this.camera.stop();
  }

  retry(): void {
    void this.camera.retry();
  }

  // --- Delayed replay ------------------------------------------------------

  private startDelay(stream: MediaStream, seconds: number): void {
    const record = () => {
      if (!this.startRecording(stream)) return;
      this.cycleTimer = setTimeout(() => {
        this.finishRecording();
        record();
      }, seconds * 1000);
    };
    record();
  }

  resumeLoopPass(atStart: boolean): void {
    const stream = this.camera.stream();
    if (!this.loopDelay() || !stream) return;
    this.loopPlaybackPaused = false;
    if (this.recorder?.state === 'paused') this.recorder.resume();
    if (atStart && !this.recorder) this.startRecording(stream, this.loopElapsed?.() ?? 0);
    this.resumeLoopReplay();
  }

  pauseLoopPass(): void {
    if (!this.loopDelay()) return;
    this.loopPlaybackPaused = true;
    if (this.recorder?.state === 'recording') this.recorder.pause();
    this.replayEl.nativeElement.pause();
  }

  finishLoopPass(): void {
    if (!this.loopDelay()) return;
    this.loopReplayReady = false;
    this.finishRecording();
    this.pauseLoopPass();
  }

  resetLoopPass(): void {
    if (this.loopDelay()) this.stopDelay();
  }

  private startRecording(stream: MediaStream, startOffset = 0): boolean {
    const mimeType = this.camera.pickMimeType();
    if (!mimeType) {
      this.delayUnavailable.set(true);
      return false;
    }
    const session = this.recordingSession;
    const chunks: Blob[] = [];
    try {
      const recorder = new MediaRecorder(stream, { mimeType });
      // Zone.js patches addEventListener for MediaRecorder events.
      recorder.addEventListener('dataavailable', event => {
        if (event.data.size > 0) chunks.push(event.data);
      });
      recorder.addEventListener('stop', () => {
        if (this.recordingSession === session && this.camera.stream() === stream) {
          this.playClip(new Blob(chunks, { type: recorder.mimeType || mimeType }), startOffset);
        }
      });
      recorder.addEventListener('error', () => {
        if (this.recordingSession !== session) return;
        this.stopDelay();
        this.delayUnavailable.set(true);
      });
      recorder.start();
      this.recorder = recorder;
      return true;
    } catch {
      this.delayUnavailable.set(true);
      return false;
    }
  }

  private finishRecording(): void {
    const recorder = this.recorder;
    this.recorder = null;
    if (recorder && recorder.state !== 'inactive') recorder.stop();
  }

  /** Swap in the clip that just finished recording and loop it until the next one. */
  private playClip(blob: Blob, startOffset: number): void {
    const el = this.replayEl?.nativeElement;
    if (!el || blob.size === 0) return;
    const previous = this.replayUrl;
    this.replayUrl = URL.createObjectURL(blob);
    this.replayStartOffset = startOffset;
    this.loopReplayReady = false;
    el.playbackRate = 1;
    el.src = this.replayUrl;
    if (!this.loopDelay()) {
      this.showingReplay.set(true);
      this.playReplay();
    }
    // Revoke only after the element has taken the new source, or the swap can stall.
    if (previous) URL.revokeObjectURL(previous);
  }

  onReplayMetadata(): void {
    if (!this.loopDelay()) return;
    this.loopReplayReady = true;
    this.showingReplay.set(true);
    this.resumeLoopReplay();
  }

  private resumeLoopReplay(): void {
    if (!this.loopReplayReady || this.loopPlaybackPaused || this.replayEl.nativeElement.ended) return;
    this.syncLoopReplay(true);
    this.playReplay();
  }

  syncLoopReplay(justStarted = false): void {
    if (!this.loopReplayReady || this.loopPlaybackPaused || !this.loopElapsed) return;
    const replay = this.replayEl.nativeElement;
    if (replay.seeking || replay.ended) return;

    const expected = Math.min(replay.duration, Math.max(0, this.loopElapsed() - this.replayStartOffset));
    if (!Number.isFinite(expected)) return;
    const drift = expected - replay.currentTime;
    // Skip time lost opening the new clip. Small corrections during playback stay smooth.
    if (Math.abs(drift) > (justStarted ? 0.03 : 0.12)) {
      replay.currentTime = expected;
      replay.playbackRate = 1;
    } else {
      replay.playbackRate = Math.abs(drift) < 0.025 ? 1 : 1 + drift;
    }
  }

  private playReplay(): void {
    void this.replayEl.nativeElement.play().catch(() => { /* the next clip can recover */ });
  }

  private stopDelay(): void {
    this.recordingSession++;
    this.loopPlaybackPaused = true;
    this.loopReplayReady = false;
    if (this.cycleTimer) {
      clearTimeout(this.cycleTimer);
      this.cycleTimer = null;
    }
    this.finishRecording();
    const el = this.replayEl?.nativeElement;
    if (el) {
      el.pause();
      el.removeAttribute('src');
      el.load();
    }
    if (this.replayUrl) {
      URL.revokeObjectURL(this.replayUrl);
      this.replayUrl = null;
    }
    this.showingReplay.set(false);
  }
}
