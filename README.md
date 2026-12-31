# Roblox AI Shorts

**A code-driven pipeline that turns a short script into a finished, voiced and captioned 3D film.**

![Frames from five finished films: a girl with a glowing heart, a woman growing with rage, a mum with extra body parts, a girl running from a monster of eyes, and a giant made of clocks](docs/images/banner.jpg)

Fourteen vertical story films so far, with a fifteenth in progress. No video generator is used for the scenes. Characters, sets, cameras and lighting are JavaScript, drawn with three.js and captured one frame at a time. The characters are Roblox-inspired; the films are not made in Roblox and are not affiliated with it.

[Method](knowledge/How%20to%20make%20an%20In%20My%20Town%20video.md) · [Lessons](knowledge/Lessons.md) · [Production log](knowledge/Production%20Handoff.md) · [Latest film's source](motion-runtime/nye)

## From flat blocks to acted scenes

![Six films in order, from flat 2D characters to lit 3D scenes with detailed costumes](docs/images/progress.jpg)

Left to right: 001, 002, 006, 007, 012 v2 and 014. Rejected versions stay in the source, because the reasons they failed shaped the next one.

## How a film is made

```mermaid
flowchart LR
  A[Script] --> B[Kokoro voices]
  B --> C[Whisper word timing]
  C --> D[three.js scenes]
  D --> E[Headless Chrome frames]
  C --> F[Captions and sound]
  E --> G[FFmpeg film]
  F --> G
  G --> H[Automated checks]
  H -->|fix the shot| D
```

Each spoken line maps to one shot function. The voice sets the timing, so cuts, lip movement and captions all follow the same data. Films render at 1080 × 1920 and 30 fps, with rendering split across parallel browser processes.

## Problems worth reading about

| What went wrong | What found it | What changed |
|---|---|---|
| Heads snapped for one or two frames, though every still looked fine | [`jumps.py`](motion-runtime/nye/jumps.py) compares each frame with its neighbours | Mouth-shape IDs were being used as loudness. [`rig.js`](motion-runtime/nye/rig.js) now maps and smooths them |
| Limbs, hats and props passed through bodies | [`check.cjs`](motion-runtime/lost/check.cjs) samples the whole film for overlaps | Clashes are found before a full render |
| Audio was safe as WAV but peaked at +0.1 dB as AAC | Measuring the encoded MP4 | A stronger limiter, and checks on the final file |
| A "permanent" change vanished from the ending | Reviewing the full film against its story rule | Continuity is checked across the film as well as shot by shot |

The films also get a full decode, a loudness check and a speech-to-text comparison with the script.

## Who did what

I choose the ideas and visual direction, reject versions that aren't good enough and decide what gets published. Claude and Codex wrote most of the code and ran the checks under that direction. The [build briefs](motion-runtime/words/BRIEF3.md) show how work is specified and reviewed.

## Explore the source

| Folder | Contents |
|---|---|
| [`motion-runtime/`](motion-runtime) | Source for each film and experiment |
| [`knowledge/`](knowledge) | Method, lessons, research and production log |
| [`videos/`](videos) | Thumbnails, captions and upload text |
| [`skill/`](skill) | Reusable instructions for AI coding agents |

<details>
<summary>Which source folder belongs to which film?</summary>

| Film | Folder |
|---|---|
| 006 Two Blinks | `gilt` |
| 007 Lost and Found | `lost` |
| 008 Blackout | `glow` |
| 009 Count The Doors | `doors` |
| 010 My Giant Dad | `giant` |
| 011 My Mum Has Nine | `liar` |
| 012 Nothing Behind Dad | `fear`, v2 in `fear2` |
| 013 Stop Moving Turn To Stone | `stone` |
| 014 I Stole The Old Year's Boot | `nye` |
| 015, in progress | `words` |

</details>

## Known limits

- This is a working archive, not a one-command build. Voice, music and frame files are left out, and some scripts expect paths from the original Windows PC.
- Checks are mostly automated or based on sampled frames. They don't replace watching and listening.
- Film 013 still has 40 one-frame jumps from the head-movement bug above.
- Music rights have not been confirmed.
