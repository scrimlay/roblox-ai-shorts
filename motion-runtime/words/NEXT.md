# 015 "In my town, words fall out" - PAUSED by owner 2026-12-31. Resume in T3 Code only when the owner says so.
Works with Claude or Codex. Read this, then BRIEF.md (story, staging, hard quality rules, deliverables) and BRIEF2.md (who does what).

## State
- DONE: story.mjs (41 beats, final), 41 voice clips, timeline: 112.43 s, 3373 frames at 30 fps, 1080x1920. Do not regenerate.
- NOT DONE: characters, 3D words, all 41 shots, sound, captions, renders. _s.js, _nye.js, shots.js, sound45.py, captions.py, full.sh, finish.ps1, verify.py, thumb.py are still unedited copies from ../nye (014).
- The Codex run was stopped while still reading; it had written no scene code. Nobody has listened to the voices yet.

## Owner's decisions
- One video first, then more. Topic was left to us. Length 110-125 s. Leave 013 alone.
- Codex writes scenes and fixes. Claude (or the owner's own terminal) runs FFmpeg and Chrome renders. Codex's sandbox refused FFmpeg (WinError 5); keep the sandbox on, do not work around it.
- No clashing, full-body movement, small extras to spot. Never upload; the owner does.

## Next
1. Codex writes the code in BRIEF2.md. By script: `python C:/Users/chris/.claude/skills/codex-partner/codex.py ask words-video BRIEF2.md --cwd <this folder> --write --effort high` (continues chat 01a2cd55-6b06-77d3-9dc8-38215555c2a3). Or open this folder in T3 Code with Codex and say: read NEXT.md and carry on.
2. Render proofs (`W=360 node run.cjs <dir> <times>`, proof.sh), look at sheets, send fixes in one batch.
3. Full render (max 3 at once), jumps.py, decode, loudness, word match.
4. Package D:/Shorts/015 - <name>/: mp4, srt, " Thumbnail.jpg", txt laid out like 014. Hashtags in title (max 100 characters), more in description, tags near 500 characters.
5. Completion gate, Production Handoff.md, PROJECT_INDEX.md row, Development Lessons.md.
