# 014 FINISHED 2026-12-31, packaged in D:/Shorts/014 - I Stole The Old Year's Boot/. Owner uploads. Everything below is history.

# 014 New Year's Eve, "In my town..." (saved 31 Dec 2026)
User asked: new In My Town video, New Year's Eve theme, visually striking, same style as the fears video (012, ../fear2), animations slightly better. Full-body acted movement like people in a movie, over-the-top characters. The user uploads it; we give MP4, title, description, tags, pinned comment, settings, thumbnail, captions.

## State
- DONE: script, 41 voice clips, timing (cuts.json, words.json, speech.json). 124.33 s, 3730 frames at 30 fps, 1080x1920.
- DONE: people.js: id 14 = Old Year (giant), id 13 = baby New Year. Don't use 13/14 as townsfolk.
- WRITTEN, UNPROVEN: all 41 shots. Edit `_nye.js` (props, snow, fireworks, helpers) and `_s.js` (shots, one per beat), then `bash mk.sh` builds shots.js (with _head.js + ../stone/_tail.js) and syntax-checks it. Syntax check passed.
- FIRST PROOF FAILED: "Identifier 'navy' has already been declared" (clash with an engine file). Renamed to navyM in _nye.js; NOT re-rendered since. More name clashes of this kind may follow. No frame has been looked at yet.

## Next
1. Re-run one frame (`W=360 node run.cjs p1 0.5`), fix any errors, then proof all beats at W=360 (max 3 renders at once), contact sheets `python sh2.py p1 out.jpg <beats>`, look at them, fix.
   Watch for: hands or props blocking faces, backs to camera, hats hiding faces, blockers in front.
2. full.sh: 3 chunks, change 3330 to 3730 and 1110 to 1244. Run in background.
3. sound45.py: change frame/duration values, effect lines per beat, footstep main ids to 18 and 14, music level keys K.
4. captions.py: asserts 45/46 to 41/42, hot words and colours. finish.ps1: 3329.jpg to 3729.jpg, -ne 3330 to 3730. verify.py: range(0,45,4) and min(45,..) and prompt names. Thumbnail text and cover.
5. Check decode, loudness, captions against audio, real frames.
6. Package in D:/Shorts/014 - <name>/ : mp4, srt, " Thumbnail.jpg", .txt in the same format as the 013 one.
7. Completion gate for 013 and 014 (format: ../fear2/v2-checkpoint.json; run python D:/RobloxDevelopment/AutonomyGate/verify.py <checkpoint.json>). Update Production Handoff.md Current state and the Short Form Studio row in D:/HermesBrain/Memory/PROJECT_INDEX.md.

## 013 Stop Moving Turn To Stone
Finished and packaged in D:/Shorts/013 - Stop Moving Turn To Stone/. Only its gate and notes are left. Its files are in ../stone.

## Notes
- cd into this folder on every command. Foreground limit 120 s. Scene, rig and helper code: engine files here, plus _head.js.
- User's rules: never upload, publish or comment unless the owner says so for that video. Do not edit or delete older videos or their folders. No paid tools. Keep updates short.
- mp4s over 30 MB can't be sent to the phone; give the folder path.

## Script (n Wren, o Old Year, y New Year, b boy) is in story.mjs
