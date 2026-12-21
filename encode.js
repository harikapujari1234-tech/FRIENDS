import {
  Output,
  BufferTarget,
  Mp4OutputFormat,
  WebMOutputFormat,
  CanvasSource,
  AudioBufferSource,
  canEncodeAudio,
  canEncodeVideo,
} from "mediabunny";

const fps = 24;
const rate = 48000;
async function score(track, duration) {
  const ctx = new OfflineAudioContext(2, rate * duration, rate);
  const source = ctx.createBufferSource();
  source.buffer = track;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.85, 0);
  gain.gain.setValueAtTime(0.85, duration - 2);
  gain.gain.linearRampToValueAtTime(0, duration);
  source.connect(gain).connect(ctx.destination);
  source.start(0);
  return ctx.startRendering();
}

export async function encode(canvas, track, duration, draw, signal) {
  const config = {
    width: canvas.width,
    height: canvas.height,
    frameRate: fps,
    bitrate: 3200000,
  };
  const channels = { numberOfChannels: 2, sampleRate: rate, bitrate: 128000 };
  for (const [video, audio, Format, type] of [
    ["avc", "aac", Mp4OutputFormat, "video/mp4"],
    ["vp8", "opus", WebMOutputFormat, "video/webm"],
  ]) {
    if (
      !(await canEncodeVideo(video, config)) ||
      (track && !(await canEncodeAudio(audio, channels)))
    )
      continue;
    signal.throwIfAborted();
    const target = new BufferTarget();
    const output = new Output({ target, format: new Format() });
    const frames = new CanvasSource(canvas, {
      codec: video,
      bitrate: config.bitrate,
    });
    output.addVideoTrack(frames, { frameRate: fps });
    const music =
      track &&
      new AudioBufferSource({ codec: audio, bitrate: channels.bitrate });
    if (music) output.addAudioTrack(music);
    try {
      await output.start();
      if (music) {
        await music.add(await score(track, duration));
        music.close();
      }
      // Explicit timestamps keep the music and video together on slower devices.
      for (let i = 0; i < fps * duration; i++) {
        signal.throwIfAborted();
        draw(i / fps);
        await frames.add(i / fps, 1 / fps);
      }
      await output.finalize();
      return new Blob([target.buffer], { type });
    } catch (error) {
      await output.cancel().catch(() => {});
      throw error;
    }
  }
  return null;
}
