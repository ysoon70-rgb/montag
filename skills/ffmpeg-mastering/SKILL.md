---
name: ffmpeg-mastering
description: >-
  Broadcast-grade FFmpeg audio mastering, video compression, and QA frame extraction on Windows (D: drive). Use after rendering any Remotion or AI video to normalize loudness (-14 LUFS), compress to social-ready H.264 (maxrate 1800k, faststart), probe exact media specs, and extract QA preview frames.
---

# FFmpeg Mastering & Delivery

Standardize every final video export on `D:\` for crisp playback across TikTok, Instagram Reels, YouTube Shorts, WhatsApp, and Google Drive.

## 1. Standard Social Delivery Compression (`maxrate 1800k`)
Use `libx264`, `yuv420p`, `+faststart`, and AAC 128k audio (with optional loudness normalization when voice levels vary):

```powershell
# Standard crisp delivery (voice already clean from ElevenLabs)
& ffmpeg -y -v error -i "<input_raw.mp4>" `
  -c:v libx264 -preset medium -b:v 1800k -maxrate 1800k -bufsize 3600k `
  -pix_fmt yuv420p -movflags +faststart `
  -c:a aac -b:a 128k -ar 48000 "<output_final.mp4>"
```

## 2. Broadcast Loudness Mastering (`-14 LUFS`)
Use when mixing voiceover + SFX or background music, or when voice loudness needs standardization for TikTok/Reels:

```powershell
& ffmpeg -y -v error -i "<input_raw.mp4>" `
  -c:v libx264 -preset medium -b:v 1800k -maxrate 1800k -bufsize 3600k `
  -pix_fmt yuv420p -movflags +faststart `
  -af "loudnorm=I=-14:TP=-1.5:LRA=11" `
  -c:a aac -b:a 128k -ar 48000 "<output_final.mp4>"
```

## 3. Mandatory `ffprobe` Verification
Always measure exact duration, resolution, FPS, codecs, file size, and bitrate on the final deliverable:

```powershell
& ffprobe -v error `
  -show_entries format=duration,bit_rate,size:stream=codec_type,codec_name,width,height,r_frame_rate `
  -of default=noprint_wrappers=1 "<output_final.mp4>"
```

Verify:
- Video: `h264`, `1080x1920`, `30/1`
- Audio: `aac` (when voice/audio is expected)
- Bitrate: `<= 1950 kbps` total (`video <= 1800k` + `audio 128k`)

## 4. Visual QA Frame Extraction
Extract 4–6 representative frames into `D:\DevTools\cache\tmp\` (never `C:\`) and inspect them with `read_file`, then clean up `D:\DevTools\cache\tmp\*`:

```powershell
foreach ($sec in @(1.5, 6.0, 12.0, 19.0, 25.0, 33.0)) {
  & ffmpeg -y -v error -ss $sec -i "<output_final.mp4>" -frames:v 1 "D:\DevTools\cache\tmp\qa_${sec}.jpg"
}
```

## 5. Post-QA Disk Cleanup
Once final compression and visual QA pass, remove `*_raw.mp4` intermediates and `D:\DevTools\cache\tmp\*` to keep `D:\` lean.
