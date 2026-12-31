# Roblox AI Shorts

Everything learned and built while making Roblox-style story Shorts: 3D scenes in three.js, rendered frame by frame in headless Chrome, with local Kokoro voices, synthesised effects and one-word captions.

## Where things are
| Folder | What |
|---|---|
| `knowledge/How to make an In My Town video.md` | The method. Start here |
| `knowledge/Lessons.md` | Mistakes found and how to avoid them |
| `knowledge/Production Handoff.md` | State and checks for each video |
| `knowledge/prompts/` | Character and animation prompts |
| `motion-runtime/` | Source for each video |
| `videos/` | Title and upload text, captions, thumbnail per video |
| `skill/` | The short-form-studio agent skill |
| Releases | Finished MP4s |

## Videos and source
| Video | Source in `motion-runtime/` |
|---|---|
| 006 Two Blinks | `gilt` |
| 007 Lost and Found | `lost` |
| 008 Blackout | `glow` |
| 009 Count The Doors | `doors` |
| 010 My Giant Dad | `giant` |
| 011 My Mum Has Nine | `liar` |
| 012 Nothing Behind Dad | `fear`, v2 in `fear2` |
| 013 Stop Moving Turn To Stone | `stone` |
| 014 I Stole The Old Year's Boot | `nye` (start new videos from here) |
| 015 words fall out | `words` (snapshot, unfinished) |

Other folders are earlier videos and rejected experiments.

## Limits
- Not a one-click build. Voice, music, rendered frames, reference images and bundled Python libraries (`doors/lib`) are left out, and scripts contain Windows paths from the original PC.
- Music rights are unchecked. Settle them before making this repo or its releases public.
- 013 still has 40 one-frame head jumps.
