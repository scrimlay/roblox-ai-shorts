# Two Blinks | 30 December 2026

Private review copy at D:/Shorts/006 - Two Blinks/006 - Two Blinks.mp4. The identical local master is review.mp4. SHA-256 45eed79f6063c4291da7384bbc64ee1ad17731e19b2bc8b004a99e554c1c45a1.

## Visual reference and production

I took 24 distinct screenshots from [Penny Machine](https://www.youtube.com/shorts/cC5uQ2a7f24). See Penny Machine frames and the 12 examples in reference.jpg. These stills are for private study only. The numbered samples are grouped by shot type. I used the street two-shots, warm window light, darker building shapes, readable face decals, tight reaction shots, tilted and high camera angles during action and one-word captions to guide the new 3D scenes. No reference frames or reference audio appear in the film.

I kept the Two Blinks script and voice from the prior project. Its soundtrack includes the supplied D:/Shorts/_Assets/Music/In this town roblox background music.mp3. The input mix is unchanged on disk. I replaced two noisy break effects in master.wav. The final encode applies gain and limiting. New sets and characters were built and animated in Three.js. The final pass reframed the collector lunge and kick in frames 3521 through 3653.

## Checks

- Headless Chrome and RTX 3060 Ti render. FFmpeg decoded all 4,500 frames and the audio. 1080 × 1920, 30 fps, 150.000 seconds, H.264 with AAC at 48 kHz. Integrated loudness −15.5 LUFS and true peak −0.8 dBTP. No black intervals at 120 ms or longer or freezes at 550 ms or longer were flagged with the thresholds in qa.py.
- Inspected samples across all 65 beats, plus action and contact frames including the overhead duck and low kick. Listened to the entire first encode in segments and the two changed portions of the final encode. Did not run an uninterrupted real-time watch or phone test.
- Verified 445 burned-in caption words and 65 SRT entries against the script and checked source hashes and the prior Zenith export. See audit.json, regression.json, probe.json, full-decode.log and motion.csv.
- Crowd movement repeats in some wide shots. Mouth shapes use speech energy and expression cues, without phoneme timing. No numerical match claimed.
- Private only. No publication or distribution rights check. Verify permission to publish the music and narration before posting.

Run powershell.exe -NoProfile -ExecutionPolicy Bypass -File build.ps1 from this directory to rebuild the local review copy. Run python qa.py to check it. Cover.png, Cover-B.png, story.srt and upload.txt accompany this cut.
