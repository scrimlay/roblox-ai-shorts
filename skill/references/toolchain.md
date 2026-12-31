# Toolchain and plan format

Preferred free/local stack: FFmpeg + FFprobe from official distribution; Python 3.10+ and Pillow; faster-whisper for local actual word timings; Kokoro or a consented human voice for narration; optionally Remotion for custom React motion. Check environment, license (including Remotion's applicable license terms), current upstream docs, dependencies and user budget before installing. Install dependencies in a per-project virtual environment, not a global environment, and pin known-good versions. Never pipe an unreviewed installer into a shell.

Upstream starting points:
- https://ffmpeg.org/download.html
- https://github.com/SYSTRAN/faster-whisper
- https://huggingface.co/hexgrad/Kokoro-82M
- https://github.com/remotion-dev/skills (review best-practice rules relevant to the task)
- https://github.com/MakeMyClip/editor (local transcript editor; verify platform support and requirements)
- https://github.com/bartlomiejborzucki/social-video-agent (inspect before executing)

## Deterministic renderer

Requirements: Python, Pillow, FFmpeg / FFprobe on PATH, FFmpeg with x264 and AAC. Supply `audio` files relative to the plan for natural narration; optional `image` for still visual; otherwise supply short `rows` for a custom illustrative information card. Each beat is one spoken caption chunk, so caption timings are tied to each actual beat audio duration, not estimated word timestamps. Provide one short line of natural speech per beat; write title variants for video/cover. Use original photography, screen recordings, or purpose-made assets in real projects. The renderer supports still assets, not multi-shot editing: use normal FFmpeg cuts or Remotion for moving footage.

Example plan (demo data):
```json
{
  "title": "Can you trust an AI saying done?",
  "cover": "AI SAID DONE.\nBUT WAS IT?",
  "series": "BUILD BETTER",
  "beats": [
    {"headline": "It said DONE.", "narration": "It said the work was complete.", "rows": ["Worker: complete", "Tests: not run"], "accent": "red", "audio": "voice-01.wav"},
    {"headline": "Run the checks.", "narration": "A real check proves the result.", "rows": ["Build: PASS", "Tests: PASS"], "accent": "green", "audio": "voice-02.wav", "image": "your-owned-image.png"}
  ]
}
```

`python scripts/render_short.py plan.json output` produces video.mp4, cover.png, captions.srt, qa.json and an isolated work directory. Add `--size 720` for quick previews or `--demo-voice` explicitly if supplied audio is absent and local FFmpeg flite support is available. Default output 1080 x 1920. Use an empty destination so existing projects are never overwritten. Default font detection tries available Windows or Linux fonts and can be overridden with `--font`.

`python scripts/transcribe.py raw.mp4 output.srt --model small --language en` uses faster-whisper on CPU with int8 by default (install in a project venv; model download needed on first use). Set `--device cuda --compute-type float16` only if CUDA/cuDNN compatibility checked. Outputs reviewed-needed SRT plus word timing JSON. This is optional; no paid API required, but the model/runtime must actually be available.

## Windows narration and recorded-footage delivery

Run `powershell -NoProfile -File scripts/narrate_windows.ps1 -Plan plan.json -Output narration` for a locally generated system-voice WAV per beat and a new narrated-plan.json; pass `-Voice "Microsoft Hazel Desktop"` only if installed. Use the returned plan with the renderer. The system voice is synthetic and should be replaced for production if it sounds robotic; it is not a voice clone.

After accurate transcription, correct the SRT against the original audio, then use `python scripts/burn_captions.py raw.mp4 reviewed.srt captioned.mp4`. This validates timestamps and decodes the resulting video. `--vertical --size 1080` uses an explicit centred crop; inspect subject and captions before delivery. Do not apply this to a video with an existing burnt caption layer.
