# Production handoff — Short-Form Studio
- Custom skill available in Windows Codex and ChatGPT skill directory; PC copy in D:\ContentStudio\ShortFormStudio-v1\skill.
- FFmpeg, Python/Pillow, Faster Whisper base (cached), and System.Speech are verified; no paid tool used.
- Local preview render passed, six timed beat captions; actual Whisper transcript produced 12 cues. Reusable Windows voice and caption-burn scripts passed against real audio. Use a fresh project folder for every export.
- Installed official Remotion best-practices skill as reference; runtime not installed or rendered yet. Review license and deps before using Remotion. Do not confuse initial technical proof with a finished social video.
- Next: choose one repeatable niche, gather original footage and make an actual editorial cut, review voice and caption accuracy, design 2 cover alternatives, verify asset rights, then get user approval before posting.

## Current state

2026-12-31. 015 words fall out RESUMED in T3 Code; Codex builds from motion-runtime/words/BRIEF3.md, Claude renders and reviews. Voices and timing done, no scenes yet.

2026-12-31. 014 New Year FINISHED: D:/Shorts/014 - I Stole The Old Year's Boot/ (MP4 527fd8f2b00d, SRT, thumbnail, txt). 41 beats, 124.33 s, 3730 frames. OWNER UPLOADS IT. Source motion-runtime/nye; edit _s.js/_nye.js, mk.sh, full.sh (50 s), finish.ps1. Fixed: heads snapped on loud vowels (rig.js used mouth-shape numbers as loudness), grey haze on impacts. 012 and 013 have the same rig fault; fix it in any new copy by starting from nye/rig.js.
Checked headless: beat sheets, motion strips, jumps.py, word match, decode, loudness. Not done: nobody listened or watched in real time; music rights unchecked.
013 finished and packaged in D:/Shorts/013 - Stop Moving Turn To Stone/, owner uploads. BUT stone/jumps.log shows 40 one-frame jumps (same rig fault as 014 had) and gate is INCOMPLETE; needs owner OK to fix and re-render. Also listen to "You were so ill that night".

### Previous state (012 v2)

2026-12-31. 012 v2 FINISHED: D:/Shorts/012 v2 - Nothing Behind Dad/ (MP4 f6213e9eab92, SRT, thumbnail, txt with title and settings). 45 lines, 115.7 s, 3472 frames. OWNER UPLOADS IT; do not upload. Old 012 v1 stays public (a8OHnkUud58) and untouched, do not ask again.
Source: motion-runtime/fear2. shots.js is final (copy shots-v2-final.js); do NOT run build.py/fix*.py again. Steps: full.sh renders, sound45.py mixes with footsteps from finalframes/steps-*.json, captions.py, finish.ps1, then AAC 320k with limiter 0.66 (default AAC peaked at +0.1 dB). pick.py + run.cjs + sheet.py = 9 sampled frames per changed beat in seconds.
Checked headless: sheets of all beats, word match, decode, loudness, gate (v2-checkpoint.json). Not done: nobody has listened or watched in real time; music rights unchecked.
Codex queued run was cancelled; Claude finished the shots. 013 (motion-runtime/stone, turn to stone) has story and voices only. Next: 013 in a new chat, reusing rig.js.

### Previous state

2026-12-31. 012 Nothing Behind Dad (your fear follows you; Dad's was the empty coat his daughter wears). Private file D:/Shorts/012 - Nothing Behind Dad/012 - Nothing Behind Dad.mp4 (SHA-256 ae318ea45a2e72d3817feb9053c7a59e60724a4f01fbf0ded6fd93f10b36a39c). PUBLIC https://youtube.com/shorts/a8OHnkUud58 verified in Studio after visibility changed independently during upload. Checks clean. Metadata and SRT entered. Thumbnail blocked by pending verification. Comment outstanding. Do not reupload. Source motion-runtime/fear. Story, voices and review by Claude; scenes, sound and render by Codex (thread fear-video). 147.6 s, 1080x1920, 30 fps, 4428 frames, full decode clean, -13.5 LUFS, peak -1.7 dBTP, Whisper 97.81%. Headless render, stills and sampled frames checked, not watched or heard in real time. Music rights unchecked. Rebuild: build-brief.md, BUILD-NOTES.md, finish.ps1.

### Previous state

2026-12-31. 011 My Mum Has Nine (every lie grows a new body part; Mum's lies were all for her daughter). Private file D:/Shorts/011 - My Mum Has Nine/011 - My Mum Has Nine.mp4 (SHA-256 a74792e736c6d8517bc621c2a16d207e4c1a779e1744b15092a22838817d6f4f). 011 private 0kwTEoEcABc verified, checks clean, English SRT and metadata saved, thumbnail blocked by pending verification. Do not reupload. Source motion-runtime/liar, made by Claude. New ids 15 Olive, 16 Mum, 17 Mayor. 142.4 s, 1080x1920, 30 fps, 4271 frames, full decode clean, -12.9 LUFS, peak -2.1 dBFS, Whisper matched 97.3%. Headless render; stills of every beat and sampled frames of the final checked, not watched or heard in real time. Thumbnail rendered from the film rig (cover.js + thumb.py), not imagegen. Known gap: Olive's bird legs from beat 44 are not shown after beat 49. Music rights unchecked. Rebuild: FILES="start people base town gsets parts wsets shots" W=1080 node run.cjs finalframes 0 4271, then finish.ps1. Read "New in 011" in the guide. Ask before making it public.

### Previous state

2026-12-31. 010 My Giant Dad (you grow when you're angry; Dad stays angry on purpose to hold up a dam). Private file D:/Shorts/010 - My Giant Dad/010 - My Giant Dad.mp4 (SHA-256 8e7ce1d78a0ce7312d0dc693ec55d5d75067ea72185e816129927a5c5319a03f). NOT UPLOADED. Source motion-runtime/giant, made by Claude. New ids 15 Tilly, 16 Dad (am_fenrir .88, pitched down). 144 s, 1080x1920, 30 fps, full decode clean, -12.9 LUFS, Whisper matched 97.8%. Stills sampled, not watched in real time. Thumbnail by Codex. Music rights unchecked. Read the "New in 010" section of the guide.

### Previous state

2026-12-31 • 009 Count The Doors • private YouTube draft 18DcWtg_QCA. Read “How to make an In My Town video.md” first.
Root D:/ContentStudio/ShortFormStudio-v1, source motion-runtime/doors, delivery D:/Shorts/009 - Count The Doors/009 - Count The Doors.mp4 SHA256 84d3f70974591e264c749e09505918abefbd99f1400c3cc23624d5ba1be44c86. SRT, TXT and thumbnail alongside. Uploaded once, clean checks. Emoji description and 490/500 tags (removed youtube shorts). AI yes, no paid promotion, not for kids. Thumbnail blocked by video verification review. Resume existing draft for thumbnail, English captions, public release and pinned comment. Do not reupload.
New Pip 15, Gran 16, Mum 17, neighbour 18. Fridge joke exposes the false voice. 134.1 s, 4023 frames. Local Three.js / headless Chrome GPU. Use current cuts, words, voice.npy, speech, mum JPGs and JS directly. Do not rerun migration scripts. Full rebuild in doors with W=1080 node run.cjs finalframes 0 4023, then finish.ps1. sound.py is the final mix.
Checks in doors: three proofs/beat, repairs (detail.jpg, hug.jpg), rig scan clips.json (body volumes only), full decode and levels audit.log, delivery.jpg, script captions, Whisper 97.21% normalized word similarity, names supplied, six-line chunks. Gran recognition and hand contacts imperfect. Sampled frames/audio, no real-time watch. Music rights unchecked. Next owner review, ask before posting.

### Earlier versions

2026-12-31. 008 Blackout (everyone is born with a chest light; Juno gave hers to Rio, her bully). Private export D:/Shorts/008 - Blackout/008 - Blackout.mp4 (SHA-256 d5b628719b679bd9fc9da8604571ddb45ca10bf6c901e6f3d6f8b96a2d9e6389). PUBLISHED publicly 2026-12-31 (uploaded by the user). Thumbnail made by Codex: 008 - Blackout Codex.png. Source motion-runtime/glow, made by Claude from the lost rigs. New: sets.js (winter town, school, canteen, bedroom, nursery, space), cast ids 10 Juno, 11 Rio, 12 Mum, 13 Bea, 14 Nurse; ids 1 and 3-9 return as background townsfolk (user wants new leads each video, old faces in the background). Voices af_heart 1.03, Rio am_puck pitched up, Mum bf_emma .9. 134 s, 1080x1920, 30 fps, full decode clean, -13.4 LUFS, Whisper matched 98.9%. Rendered in Claude's cloud workspace, scripts there use /home/claude paths. Stills sampled, not watched in real time. Music rights unchecked. Always ask before posting. The horror outline becomes 009.
Style references from the user's recording (2026-12-31): very tight face close-ups, wide-eyed reaction faces with sweat drops, shots framed through doors and windows, top-down shots, darker lamp-lit rooms, single-word white captions. Try more of these in 009.

### Earlier versions

2026-12-31. 007 Lost and Found. Private export D:/Shorts/007 - Lost and Found/007 - Lost and Found.mp4 (SHA-256 a61d6b2905892bd7df8df71b1b89bda1f2f1a6391cf0bef4652f79601bd7c51b). Source motion-runtime/lost: story.mjs, people.js, town.js, shots.js, sound.py, captions.py, encode.sh, cover.js, check.cjs (clip hunter). Voice af_heart 1.03 (same as Two Blinks), Moss bm_george .9. 142 s, 1080x1920, 30 fps, full decode clean, -13.5 LUFS, Whisper matched 97.6% of the script. Frames sampled headless; not watched in real time. Minor limb overlaps remain. Music rights unchecked. PUBLISHED publicly 2026-12-31 with user approval: https://youtube.com/shorts/RgWY5iGHlfg (copyright check clean, AI disclosed, not made for kids, comment and reply posted; comment NOT pinned: YouTube showed "Your video is being reviewed", result within 24 hours, so check status then pin). Always ask before posting. 006 Two Blinks was not in the channel Shorts list that day. Next: 008 horror, horror-outline.md. Reuse the lost rigs. D:/Shorts now has one folder per video. Preserve Zenith separately. Do not resume the rejected echo grid.

### Earlier versions

2026-12-30. Two Blinks. Private verified export D:/Shorts/006 - Two Blinks/006 - Two Blinks.mp4 (SHA-256 45eed79f6063c4291da7384bbc64ee1ad17731e19b2bc8b004a99e554c1c45a1). Use motion-runtime/gilt for the current source, review.md, build.ps1, qa.py, story.srt, covers and upload.txt. Preserve Zenith separately. Do not resume the rejected echo grid.
Rebuilt the visuals for the existing narrated story using 24 screenshots of https://www.youtube.com/shorts/cC5uQ2a7f24 in gilt/Penny Machine frames and reference.jpg. Use the reference for lighting, simple face decals, staging and camera angles. Original 3D scenes, user-supplied music, two revised glass effects.
Headless GPU render, full FFmpeg decode, 150 s at 1080 × 1920 and 30 fps. Inspected samples from all 65 beats, verified 445 caption words and heard the whole first soundtrack plus revised sections. Gate passed. No real-time watch, phone check or similarity score. Crowd timing can repeat. User liked this cut. Copy-ready title, description, tags and pinned comment verified in gilt/upload.txt. New thumbnail D:/Shorts/006 - Two Blinks/006 - Two Blinks.png verified. Expanded tags in upload.txt. User will upload. Three Lives Part 4 cover saved at D:/Shorts/004 - One Percent/004 - One Percent.png. Matched the sign in the channel screenshot to the opening narration. No posting here. Check rights before release.

### Earlier versions

2026-12-30 Short Form Studio. Meridian rated 82. Goal 90 against supplied castle screenshots, preserve narrative and exact audio. Private D:/Shorts/005 - Zenith/005 - Zenith.mp4 411240a8cc4c under motion-runtime/zenith. See review.md for checks and limitations. Rebuild via build.py using ../meridian/film.js as base. No publishing. Next review contact continuity per review.md.

2026-12-30 Short Form Studio. Solstice rated 48. Goal 90 against supplied castle screenshots, preserve narrative and exact audio. Private D:/Shorts/_Old versions/005 - Meridian.mp4 5ab9f89c77eb under motion-runtime/meridian. See review.md for checks and limitations. Rebuild via build.py using ../solstice/film.js as base. No publishing. Next review contact continuity per review.md.

### Earlier versions

2026-12-30 Short Form Studio. Rejected daybreak grid. Private D:/Shorts/_Old versions/005 - Solstice.mp4 512fc342341f under motion-runtime/solstice. See review.md for checks and limitations. Rebuild via build.py (upgrade.py already applied). No publishing. Next private viewing.

### Earlier versions

2026-12-30 Short Form Studio. Original D:/Shorts/_Old versions/005 - Off.mp4 f2c082243d35 rejected visually. Private candidate D:/Shorts/_Old versions/005 - Nightfall Preview.mp4 3edb720fe632 under motion-runtime/nightfall. Same rigs and partial blocking, lantern set, new costumes, effects, camera. Headless decode + compare.jpg, check.jpg and ankle strip inspected, night.json visual gate passed. No live screening. Preview unscored. Separate nightfall/scored.mp4 uses supplied MP3, decoded and audio sampled. Earlier viewing notes in Shorts Visual Research.md, no prior captures located. Paused. Birdies Button visual study saved in Shorts Visual Research.md. Use simple block acting, textured sets and repeated staging. Next await direction.

## Motion runtime update
- Installed project-scoped Remotion 4.0.551 and Kokoro JS 1.2.1. Local ONNX model generated six narration beats. 1080x1920 H.264/AAC motion video rendered 586 frames, 19.541 s; decoded cleanly. Cover and 11 actual ASR cues in motion-runtime/out. First/middle/later/cover frames inspected, no clipping. Narration quality still needs a listening review; no social publication or paid tools.
- Use motion-runtime/narrate.mjs and prepare.mjs for next original short; reuse pinned dependencies and model cache.



008 Blackout PUBLIC https://youtube.com/shorts/liBlZl9MA4g. Clean checks, Codex thumbnail, metadata, English captions and comment posted. Pin pending Google verification review. Do not reupload.
