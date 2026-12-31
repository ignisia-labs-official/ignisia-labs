# Course 7 research: Short video ads made with code

**Promise:** Build 9:16 ads from real footage, a neural voice and captions, and score every one before posting.

**Audience:** Solo founders and small teams who need short vertical video ads but have no production crew or budget.

**Estimated course time:** 4 to 6 hours, including reading, exercises and the final project: about 75 to 80 minutes of reading, 60 to 90 minutes of exercises, 2 to 3 hours to make and score the final ad, plus an optional 48-hour wait before logging results.

**Read date:** 2026-12-31. Every platform limit, policy, price and technical default below was read from the linked primary source on that date. Platforms and voice providers change their rules. Recheck the source before you post or pay for anything.

## Overview

A short vertical ad can be made with a phone, a script, a synthetic voice, a caption file and one command-line tool. That is the whole production stack in this course. You do not need a film crew, a subscription editor or a paid ad account to make the first version.

The method has five parts:

1. Write one clear idea for one person, with a hook in the first seconds and one call to action.
2. Record real footage of the product or the problem it solves. Make sure you have the right to use every frame.
3. Generate a neural voice, which is synthetic speech made by a machine learning model, and disclose that the voice is synthetic where it could matter to the viewer.
4. Add captions, place them inside the safe zone, and assemble the video with FFmpeg, a free command-line tool for audio and video.
5. Score the result before posting, post it, and record what happened without inventing benchmarks.

"Made with code" does not mean "made without judgement". FFmpeg will do exactly what the command says, including clipping the audio, putting text under the platform's buttons or cutting the product out of frame. The scorecard is how you catch those mistakes before a viewer does.

The course is honest about limits. Platform rules differ for organic posts and paid ads, and they change. This note records what the official pages said on 2026-12-31 and points to the page to recheck. It contains no engagement benchmarks, no "best time to post" claim and no algorithm hack. Those claims are usually unsourced, and the platforms do not publish a simple formula for reach.

## Key ideas

### 1. One ad, one idea, one action

A short ad has room for one promise and one next step. Google's ABCD guidance for video ads sums up four jobs: **Attention** (hook and sustain attention), **Branding** (show the brand early and throughout), **Connection** (help people think or feel something) and **Direction** (ask for one clear action) [S12].

Google's creative guidance for YouTube also says to capture attention in the first 5 seconds, include a voice-over, feature the product early and state a clear benefit [S13]. Treat these as design prompts, not guarantees. A clear ad for the wrong offer still fails.

Write the ad as a single sentence before you write the script: "Show [person] how [product] does [one job] so they can [one result]." If the sentence needs the word "and" three times, split the idea into two ads.

### 2. The 9:16 frame is tall, narrow and partly covered

A 9:16 frame has 9 units of width for every 16 units of height. The common full HD size is 1080 by 1920 pixels. That gives a tall canvas that fills a phone screen.

Official platform guidance lines up on vertical video, but the exact limits differ:

- **TikTok auction in-feed ads (non-Spark):** vertical 9:16 is recommended, at 540 by 960 pixels or more, in .mp4, .mov, .mpeg, .3gp or .avi, up to 10 minutes, 500 MB or less, with a bitrate of 516 kbps or more [S6].
- **YouTube Shorts:** uploads can be up to 3 minutes with a square or vertical aspect ratio [S4]. YouTube's general encoding guidance recommends MP4 with H.264 video and AAC-LC audio; it also recommends placing the file index (the "moov atom") at the front of the file for fast start [S5].
- **Instagram Reels:** uploads can have an aspect ratio between 1.91:1 and 9:16, with a minimum frame rate of 30 frames per second and a minimum resolution of 720 pixels [S8].

The interface draws on top of the video. Meta tells advertisers to keep the top, bottom and side edges free of key text, logos and creative elements for 9:16 ads in Stories, Reels, Feed and Facebook in-stream reels [S7]. It adds a stronger rule: if you include disclaimers on a Reels ad, leave the bottom 40 percent free of text, logos and other key elements [S7]. TikTok says the safe zone size depends on the video dimensions, caption length and ad format, and it publishes safe-zone files for download [S6].

So design inside a centre band. Keep the hook, product and captions away from the outer edges. Check the preview on a real phone before posting. Do not rely on a desktop preview to show where the platform's buttons will sit.

### 3. Use real footage you have the right to use

Real footage shows the product as it is. Record the screen or the person using it. Use your own recordings or footage with a clear licence that covers commercial use, social posts and edits.

YouTube's Shorts upload page warns that using copyright-protected material can lead to a Content ID claim, removal, or a copyright strike if a rights owner sends a valid takedown notice [S4]. Our own rule is simpler than any one platform's rule: if you cannot name the source and the licence of a clip, music track or voice, do not use it in an ad. This is field experience, not a legal standard. When in doubt, record it yourself or get written permission.

For screen recordings, hide private data. Use a demo account or seed data. Show one task from start to finish. A short, real sequence of a person booking a slot or planning a week of meals is stronger proof than a slow pan across a logo.

### 4. Script the hook, proof, demo and call to action

A 20 to 30 second ad is long enough for four beats:

1. **Hook (0 to 3 seconds):** name a problem the viewer recognises, or show the result first. Google's guidance says to capture attention in the first 5 seconds [S13].
2. **Proof (3 to 8 seconds):** show the real product or the real outcome. Do not claim a result you cannot show or support.
3. **Demo (8 to 20 seconds):** show one task in steps. Keep the brand visible early and throughout, as the ABCD guidance recommends [S12].
4. **Call to action (last 3 to 5 seconds):** say one thing to do. "Try it free, no account needed" is a call to action. "Learn more about our journey" is not.

Read the script aloud with a stopwatch. If a sentence is hard to say in one breath, shorten it. Write the captions from the same script so the voice and the on-screen words match.

### 5. Use a neural voice and say that it is synthetic

A neural voice is synthetic speech generated by a trained model. Google Cloud Text-to-Speech describes its output as natural-sounding, synthetic human speech and lets you choose different voices and adjust speaking rate, pitch, volume and sample rate [S18]. Microsoft's text-to-speech documentation describes prebuilt neural voices and custom neural voices, and says customers must get sufficient consent from voice talent to create a custom voice [S17].

Disclosure is not optional in the way some creators treat it. Microsoft's transparency note says it requires customers to disclose the synthetic nature of text-to-speech voices to users, and it asks creators to exercise editorial control over what a synthetic voice says [S17]. The note also warns that synthetic voices can make false or misleading content more convincing [S17].

Platforms have their own rules:

- **YouTube** requires creators to disclose AI-generated or altered content that seems realistic, including content that makes a real person appear to say or do something they did not, alters footage of a real event or place, or generates a realistic scene that did not occur. Creators disclose during upload in the "AI use" setting; the label can appear in the expanded description or on the player [S14]. Google's list says caption creation and adding production assistance such as a script or title do not need disclosure, while realistic generated scenes do [S14].
- **TikTok** asks creators to label content that is completely generated or significantly edited by AI. It says it requires labels on all AI-generated content that contains realistic images, audio and video, and it may add an automatic label using C2PA Content Credentials or its own detection [S15]. TikTok also lists uses that are not allowed at all, such as fake authoritative sources or the likeness of a minor without permission [S15].
- **Meta** says it automatically applies an "AI info" label to ads created or significantly edited with some Meta generative AI tools, or when it detects third-party generative AI tools through signals such as C2PA. The label appears under "About this ad" [S16]. Meta also requires disclosure for ads about social issues, elections or politics that use photorealistic AI-created or edited imagery or realistic audio [S16].

The safe habit is to disclose more than the minimum when the voice could be mistaken for a real person. Add a plain line in the caption or on-screen: "Voice: synthetic narration." Do not clone a real person's voice without written permission. Do not make a synthetic voice say something the person did not say. Check your voice provider's terms before you publish. For a no-key, no-paid-plan route, use Piper, a free, open-source local neural text-to-speech engine that runs on your own computer. Install it with `pip install piper-tts` using Python 3.9 or newer, download a voice, and generate the WAV locally [S19][S20][S23]. The example voice `en_US-kathleen-medium` appears on Piper's commercial-use list; the engine is GPL-3.0-or-later and each voice model has its own licence in its MODEL_CARD, so check both before publishing [S19][S21][S22].

### 6. Captions are part of the ad, not an extra

Viewers often meet an ad with the sound off. Whether yours do or not, captions make the ad usable for people who are deaf or hard of hearing, and they make the message readable when a phone is muted. The Web Content Accessibility Guidelines success criterion 1.2.2, Captions (Prerecorded), says captions must be provided for all prerecorded audio in synchronized media, except in a few cases. W3C explains that captions include dialogue and also identify speakers and meaningful sounds [S11].

WebVTT is a plain-text format for timed caption cues. The W3C specification says a WebVTT file is UTF-8, has the MIME type `text/vtt` and begins with the string `WEBVTT`; each cue has a start time, an arrow and an end time, and cue end times must be later than start times [S9]. MDN describes how browsers attach WebVTT tracks to video with the `<track>` element or the WebVTT API, and how text tracks can serve captions, subtitles, chapters or metadata [S10].

For a 9:16 ad, captions need to work as burned-in text because not every social player lets the viewer switch on a subtitle track. Keep each cue to one short line, or two very short lines. Use large text, strong contrast and a solid or semi-opaque background plate. Place captions inside the safe zone, above the bottom 40 percent on Meta Reels if a disclaimer is present [S7].

Captions are also a proofreading tool. If the voice says "thirty days" and the caption says "thirty days", the viewer sees the same claim twice. If the caption is wrong, the ad is wrong.

### 7. Build the ad with FFmpeg, one layer at a time

FFmpeg is a free program that reads video and audio, applies filters and writes a new file. Its filters documentation describes the tools used in this course: `scale` changes frame size, `crop` cuts a rectangle from the frame, `pad` adds borders, `drawtext` draws text, `subtitles` draws subtitles on video, `overlay` places one image or video on another, `amix` mixes audio inputs and `loudnorm` normalises loudness [S1].

A reliable edit uses separate passes instead of one huge command:

1. **Conform the footage.** Use `scale` and `crop` or `pad` to make every clip 1080 by 1920, with square pixels and a constant frame rate. Check that faces, hands and the product are not cut off.
2. **Cut to the script.** Give each shot the number of seconds the script needs. Keep clips in a folder in order or build a concat list.
3. **Add the voice.** Place the neural voice track at the start. Measure its length. Then set the video length to match or trim the voice.
4. **Add music or room sound at a low level.** Use `amix` with lower weights for music than for voice. The FFmpeg documentation shows weighting music at a quarter of the vocal level, and warns that disabling normalisation can create heavy clipping unless inputs are already managed [S1].
5. **Add captions and on-screen text.** Use `drawtext` for a short hook and call to action, and the `subtitles` filter for a timed WebVTT or subtitle file. Keep both inside the safe area.
6. **Normalise the audio.** `loudnorm` implements EBU R128 loudness normalisation, with single-pass and double-pass modes and targets for integrated loudness, loudness range and true peak; its documented defaults are -24.0 LUFS integrated and -2.0 dB true peak [S1]. Use a target that suits your platform, then listen on a phone. Loudness numbers are not a substitute for listening.
7. **Encode the final file.** Use an H.264 video stream and an AAC audio stream in an MP4 container with fast start [S5]. For H.264, the FFmpeg guide describes Constant Rate Factor (CRF) as a quality target from 0 to 51, with 23 as the default and 17 to 28 as a sane range for many uses, and says a slower preset gives better compression [S2]. For AAC, the native FFmpeg encoder is the default and accepts a bitrate with `-b:a` [S3].

### 8. Score before you post

A scorecard turns "this feels good" into a check you can repeat. Score the ad on the jobs that matter: hook, one clear idea, proof, product visibility, pace, caption accuracy, sound-off comprehension, audio quality, safe-zone placement, honest claims, synthetic voice disclosure and one call to action.

The scorecard in this course uses a 0 to 2 scale per line. A zero means missing or wrong. A one means present but weak. A two means clear and checked. Set a minimum total before you post, and do not let a high score on visuals hide a zero on honesty or caption accuracy.

Scoring is a self-review, not a prediction of sales. A well-made ad can still fail because the offer, audience or channel is wrong. A poorly made ad can get views and still waste them. Keep the scorecard with the posted file name so you can compare later.

### 9. Post, observe and learn without invented benchmarks

Post the ad where your audience already is. Write a short caption that repeats the one action. Add the synthetic voice disclosure and any platform AI label. Then record a few real facts after a set period: views, comments, saves, link clicks if you have them, replies and direct messages. Do not compare them to a "viral benchmark" copied from a screenshot.

No tracking script is required for this course. If you add a link, use a UTM tag so your own website analytics can tell you which post brought the visit. That is a normal query-string label, not a hidden tracker in the video.

Learn one thing per ad. Change one variable next time: the hook, the first frame, the captions or the call to action. If you change everything at once, you will not know what helped. Stop a format after a fair trial if it gets no useful replies or visits, and put the effort into the channel that produced real conversations.

## Supporting details

### The frame, duration and export settings

The table below separates platform rules from our own starting defaults. A platform rule is a requirement or a recommendation from the official page. A starting default is a choice we make so every file begins in the same place. You can change a starting default. You cannot ignore a platform limit.

| Setting | What to use | Where it comes from |
|---|---|---|
| Canvas | 1080 by 1920 pixels, 9:16 | Our starting default. It is a clean 9:16 frame that fits the vertical guidance below. |
| TikTok in-feed ad (non-Spark) | 9:16 vertical recommended, at least 540 by 960 pixels | TikTok Ads Manager lists these as minimum dimensions for non-Spark auction in-feed ads [S6]. |
| YouTube Shorts upload | Square or vertical, up to 3 minutes | YouTube's Shorts upload instructions state both limits [S4]. |
| Instagram Reels upload | Aspect ratio from 1.91:1 to 9:16, minimum 30 fps and 720 pixels | Instagram Help gives these limits for reel uploads [S8]. |
| Container and codecs | MP4, H.264 video, AAC-LC audio, fast start | YouTube's recommended upload encoding settings list MP4, H.264, AAC-LC and the moov atom at the front of the file [S5]. |
| File size and bitrate on TikTok | 500 MB or less, 516 kbps or more | TikTok's in-feed ad specifications list both limits [S6]. |
| Duration | 15 to 30 seconds | Our starting default for a first ad. A 20-second script has room for four beats and is quick to rerecord. Check the current platform guidance before you post. |

A 1080 by 1920 file is larger than the minimums listed above for TikTok in-feed ads and Instagram Reels. That is deliberate. It gives room for text to stay sharp and for crops on taller phone screens. The cost is file size. A 25-second clip at a sensible H.264 quality setting is usually small enough for social upload, but always check the exported file size against the platform limit.

If your source is horizontal 16:9, do not stretch it to 9:16. Stretched faces and text look wrong and are hard to read. Either record vertical footage, or put the horizontal footage on a 9:16 canvas with a clear background and use the space above and below for captions. The `pad` filter adds those borders, and `crop` removes unwanted edges [S1].

### Safe zones and text overlays

Meta defines the safe zone as the area where important elements such as text overlays and logos will not be cropped or covered by the user interface [S7]. For 9:16 ads in Stories, Reels, Feed and Facebook in-stream reels, Meta says to keep the top, bottom and side edges free of key creative elements, text and logos [S7]. It also says that if a Reels ad includes a disclaimer, the bottom 40 percent should stay free of text, logos and other key creative elements [S7].

Meta's other overlay advice is practical for any vertical ad: use a modern, clean font at a large enough size with a contrasting colour, do not cover the visuals, do not cram in too many messages because an ad usually has one call to action, and stay inside the safe zone [S7].

TikTok does not publish one fixed safe zone for every ad. It says the safe zone size depends on the dimensions, the ad caption length and any extra formats, and it provides safe-zone files for download [S6]. TikTok also displays non-Spark in-feed ad captions in white with a uniform font that cannot be changed, and it does not support clickable links, @ symbols or hashtags in that field [S6]. That is another reason to put the important words in the video and keep the platform caption simple.

Our field experience gives one working rule for a 1080 by 1920 frame: keep critical text in the middle 70 percent of the height, and keep the bottom 25 to 30 percent free of anything a viewer must read. This is a design default, not a platform rule. Check the actual preview after upload.

### Captions that fit the frame

A WebVTT file is simple text. The specification requires UTF-8 and the `WEBVTT` header, and each cue has a start time, `-->`, an end time and the cue text [S9]. This example has three cues:

```text
WEBVTT

00:00.000 --> 00:02.400
Still planning every meal by hand?

00:02.400 --> 00:06.000
Plan the week in one screen.

00:06.000 --> 00:09.500
Works without a signal.
```

Keep cues short. A cue that fills four lines will cover the product and break the safe zone. Write one thought per cue, and keep the timing inside the spoken phrase, not after it. The W3C caption guidance says captions should include meaningful non-speech sounds as well as dialogue [S11]. For a music-only ad, that means the visuals and any key sound cue need a text equivalent. For a narrated ad, make sure the captions match the synthetic voice word for word.

WebVTT also works in a web player. MDN shows how to attach a caption track to a `<video>` element with `<track kind="captions">` [S10]. That is useful when the ad also lives on your own site. For social platforms, burn the same cues into the video with the FFmpeg `subtitles` filter, because many social players do not expose a caption track switch [S1].

### Choosing and checking a neural voice

A text-to-speech service turns written text into audio. Google Cloud Text-to-Speech says the output of synthesis is called synthetic speech, and it lets you pick a voice and adjust speaking rate, pitch, volume and sample rate; it also supports Speech Synthesis Markup Language (SSML) for pauses and pronunciations [S18]. Microsoft's documentation covers prebuilt neural voices and custom neural voices, and says custom voice customers must get sufficient consent from the voice talent under applicable laws [S17].

For this course, use a prebuilt voice. Do not clone your own voice or anyone else's unless you have checked the provider's rules and have written consent. Write short sentences. Use punctuation to control pauses. Generate the whole script in one pass if the service supports it, so the tone stays consistent. Then read along with the audio and fix any mispronounced product name with SSML or a phonetic spelling.

### What the platforms say about AI and synthetic voices

The rules are not identical. This table records what the official pages said on 2026-12-31.

| Platform or provider | What the official page says | What to do in practice |
|---|---|---|
| YouTube | Creators must disclose realistic AI-generated or altered content, including a real person appearing to say or do something they did not, altered footage of a real event or place, and realistic scenes that did not occur. Disclosure uses the "AI use" setting during upload; a label can appear in the expanded description or on the player [S14]. | If your ad uses a synthetic voice, find the AI use question in the upload flow and answer it honestly. Add a plain disclosure in the description too. |
| TikTok | TikTok requires labels on all AI-generated content that contains realistic images, audio and video. It offers a creator label, may add an automatic label, and uses C2PA Content Credentials to recognise some AI content [S15]. | Use the AI-generated content setting when you post, and add the disclosure in the caption. |
| Meta ads | Meta automatically applies an "AI info" label to ads created or significantly edited with some Meta generative AI tools, or when it detects third-party generative AI tools through signals such as C2PA. The label appears under "About this ad" [S16]. Ads about social issues, elections or politics must disclose photorealistic AI-generated or edited media and realistic audio [S16]. | Check the preview for an AI info label before publishing. Do not remove or hide a label. Add your own disclosure for a synthetic voice. |
| Microsoft text to speech | Microsoft requires customers to disclose the synthetic nature of text-to-speech voices to users, asks for editorial control, and requires explicit written permission for custom neural voices [S17]. | Disclose the synthetic voice and do not use a clone without written permission. |
| Google Cloud Text-to-Speech | Google describes the output as synthetic speech and says audio files can be used in applications or media in compliance with the Google Cloud Platform Terms of Service and applicable law [S18]. | Check the current terms and add a clear synthetic voice disclosure. |

A short on-screen line is cheap and clear: "Voice: synthetic narration." You can put it under the call to action or in the caption. A viewer who reads it knows what they are hearing. A regulator or platform reviewer who checks the ad sees that you did not hide it.

### Encoding settings in plain words

H.264 is the video codec that YouTube recommends for uploads [S5]. CRF is a quality setting: lower numbers keep more detail and make larger files. The FFmpeg H.264 guide says CRF ranges from 0 to 51, with 23 as the default, describes 17 to 28 as a sane range, and says a slower preset gives better compression [S2]. For a short social ad, CRF 20 with the `medium` or `slow` preset is a reasonable starting point. If the file is too large, raise the CRF before you lower the resolution.

AAC is the audio codec. FFmpeg includes a native AAC encoder and accepts a target bitrate with `-b:a` [S3]. Use AAC-LC in an MP4 file, as YouTube recommends [S5]. Set the frame rate to match the footage, and keep it constant. For a 30 fps source, encode at 30 fps. Do not mix 30 fps and 60 fps clips in one ad.

Audio loudness matters more than most beginners expect. Phone speakers are small, and a quiet voice disappears under street noise. FFmpeg's `loudnorm` filter implements EBU R128 loudness normalisation with integrated loudness, loudness range and true peak targets, and its documented defaults are -24.0 LUFS integrated and -2.0 dB true peak [S1]. Our field experience is that a two-pass loudness measurement, then a fixed gain adjustment, gives a more consistent result than a single dynamic pass. Whatever target you choose, keep the true peak below 0 dB so the file does not clip, and listen to the final export on a phone.

### A tested FFmpeg pattern

These commands were run on FFmpeg 7.0.2 while preparing this course. They use plain placeholder names in capitals. Replace them with your files. The complete command sheet is in the templates folder.

Our test build did not include the `drawtext` filter, so the tested path burns all text through the `subtitles` filter with a WebVTT file and a local Manrope font. The test build used two conformed 10-second clips, a 20-second voice track that was normalised to `voice_norm.wav`, and a 20-second music bed. The final output was 1080 by 1920, 30 fps, H.264 with AAC stereo audio at 48 kHz. Video and audio were both 20.000000 seconds long. Frames at 3 and 16 seconds were opened to check that each caption appeared once in the right place. The earlier 9.5-second caption test was used only to inspect the text, not as an input to the final mix.

First, check what the tools in your build support:

```bash
ffmpeg -version
ffmpeg -hide_banner -filters | grep -E 'subtitles|loudnorm|amix|drawtext|overlay'
```

The second command should list `subtitles`, `loudnorm` and `amix`. `drawtext` and `overlay` are optional. If `subtitles` is missing, install a full FFmpeg build with libass support, or render the caption as transparent PNG images and use `overlay` instead [S1]. If `drawtext` is missing, use the subtitle path shown below rather than a drawtext command.

Next, make a 1080 by 1920 clip from a source of any size. This scales the source to cover the frame and crops the extra width or height from the centre:

```bash
ffmpeg -y -i SOURCE.mp4 -t 6 \
  -vf "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,setsar=1" \
  -r 30 -c:v libx264 -preset medium -crf 20 -pix_fmt yuv420p -an clip_01.mp4
```

`scale` with `force_original_aspect_ratio=increase` makes the shorter side fill the frame, and `crop` trims the longer side to 1080 by 1920 [S1]. `setsar=1` marks square pixels. `-an` drops the source audio, which is useful while you build the new mix. Use `pad` instead of `crop` when you want the whole source visible and accept borders.

For a caption test, the `subtitles` filter can draw timed captions from a WebVTT file. Put a font file in a local `fonts` folder, for example `fonts/Manrope.ttf`, then run this test. The `-t 9.5` limit is only for the test; do not feed `clip_01_text.mp4` into the final mix:

```bash
ffmpeg -y -i clip_01.mp4 \
  -vf "subtitles=captions.vtt:fontsdir=fonts:force_style='FontName=Manrope,FontSize=18,PrimaryColour=&H00FFFFFF,OutlineColour=&H00000000,BorderStyle=3,Outline=0,Shadow=0,MarginV=90'" \
  -t 9.5 -c:v libx264 -preset medium -crf 20 -pix_fmt yuv420p -an clip_01_text.mp4
```

`subtitles` draws the cues on top of the video using libass [S1]. `force_style` sets the font, size, colours and vertical margin. `MarginV=90` lifts the caption away from the bottom edge. Open a frame from the test output to check the style. The final command joins the full-length, un-captioned clips and burns the same caption file once, so each cue covers the whole ad when cue times follow the finished timeline.

A `drawtext` filter also exists for simple static text [S1]. It was not in our test build. If your build lists it, a working shape is:

```bash
ffmpeg -y -i clip_01.mp4 \
  -vf "drawtext=fontfile=/path/to/font.ttf:text='Plan the week in one screen':fontcolor=white:fontsize=64:box=1:boxcolor=black@0.75:boxborderw=24:x=(w-text_w)/2:y=h*0.36" \
  -c:v libx264 -preset medium -crf 20 -pix_fmt yuv420p -an clip_01_text.mp4
```

That command is documented, not tested here. Check the result on a frame before you rely on it.

Finally, normalise the voice once, then combine the full-length un-captioned clips, burn captions once, add the voice and music, and encode. The tested path requires `voice_norm.wav`; do not substitute the raw `voice.wav` without checking the result again:

```bash
ffmpeg -y -i voice.wav -af "loudnorm=I=-14:TP=-1:LRA=7" -ar 48000 voice_norm.wav

ffmpeg -y -i clip_01.mp4 -i clip_02.mp4 -i voice_norm.wav -i music.wav \
  -filter_complex "[0:v][1:v]concat=n=2:v=1:a=0[v];[v]subtitles=captions.vtt:fontsdir=fonts:force_style='FontName=Manrope,FontSize=18,PrimaryColour=&H00FFFFFF,OutlineColour=&H00000000,BorderStyle=3,Outline=0,Shadow=0,MarginV=90'[vout];[2:a]volume=1.0[voice];[3:a]volume=0.18[music];[voice][music]amix=inputs=2:duration=first:normalize=0[aout]" \
  -map "[vout]" -map "[aout]" -t 20 \
  -c:v libx264 -preset medium -crf 20 -pix_fmt yuv420p -r 30 \
  -c:a aac -b:a 192k -ar 48000 -ac 2 -movflags +faststart ad_final.mp4
```

The filter graph concatenates the un-captioned clips, burns the WebVTT captions once, sets the music to 0.18 of its source volume, mixes the normalised voice and music with the voice first, and maps the results to the output [S1]. `normalize=0` means the mix is not automatically scaled; keep the music low and check the peaks so it does not clip. The `-movflags +faststart` option places the index at the front of the MP4, which matches YouTube's fast-start recommendation [S5]. After export, run `ffprobe` to check width, height, duration, frame rate, codecs and audio channels before you upload. Check that video and audio durations match within 0.1 seconds. In our test both were 20.000000 seconds.

On a minimal Linux machine, our test hit a fontconfig error and libass drew no caption. Setting `FONTCONFIG_FILE` to a small config that points at the local `fonts` folder and a cache folder fixed it. That is our field experience, not a requirement on every machine. Always open a frame or play the final file to confirm the caption is visible [S10][S1].

### A pre-post scorecard

The scorecard has 12 rows and a 0 to 2 scale, for 24 points total. Our threshold is 20 points, with no zero on any row. This is our field experience, not an industry standard. The rows cover the jobs in the key ideas:

| Area | What a score of 2 looks like |
|---|---|
| Hook | The first 3 seconds name a problem or show the result without a long logo intro. |
| One idea | A stranger can repeat the main promise after one viewing. |
| Proof | Real footage shows the product or outcome, and every claim is true and supportable. |
| Brand | The product name or logo appears early and is easy to find again. |
| Demo | One task is shown from start to finish in a way a beginner can follow. |
| Pacing | No clip stays on screen after its point is made; the ad ends when the action is clear. |
| Captions | Words match the voice and are readable on a phone in under a second. |
| Sound-off | The full message and call to action make sense with the audio muted. |
| Audio | Voice is clear, music does not cover it, and peaks do not clip. |
| Safe zone | Text and logos survive the platform interface and a real phone screen. |
| Honesty | No invented stat, review, result or endorsement; synthetic voice is disclosed. |
| Call to action | One specific action is spoken, shown and repeated in the caption. |

Score the ad before posting. If a row scores 0, fix it. If the total is below 20, make one focused change and score again. Save the score with the file name, the post URL and the date. That record is how you learn which choices worked.

### What to record after posting

Record only what you can see on the platform or in your own site analytics: views, likes, comments, saves, shares, link clicks, direct messages and sign-ups if you can trace them honestly. Do not call a view a customer. Do not call a click a sale. After a set period, for example 48 hours, write one sentence about what you learned and one change for the next ad. If a post brings useful replies but few views, the message may be right for a small audience. If it brings views but no useful action, check the call to action and the landing page.

No benchmark numbers are included here. A number from someone else's account, niche or budget does not predict yours. The only useful baseline is your own last ad.

## Steps

Follow these steps in order. Each one leaves an artefact you can check.

1. **Name one viewer and one job.** Write: "This ad is for [a specific person] who wants [one job] so they can [one result]." If you cannot name the person, write down where they already spend time. That decides the platform and the tone.
2. **Write a one-sentence brief.** Use the brief template. State the product, the one promise, the proof you can legally show, the call to action and the synthetic voice disclosure. Keep it to one page.
3. **Write the 20-second script.** Use four beats: hook, proof, demo, call to action. Put a rough time beside each line. Read it aloud with a stopwatch. Cut any sentence that does not move the viewer to the next beat. The script is the source of truth for both the voice and the captions.
4. **List the shots and the rights.** For each shot, write what the viewer sees, how long it lasts, where it comes from and what licence or permission covers it. If the rights field is blank, do not record that shot. Log every clip, music track, font and voice in the voice and rights checklist.
5. **Capture real footage.** Record the product on a phone or with a screen recorder in vertical orientation. Use demo data, never a real customer's private information. Capture more than you need so you can cut tight. If you only have horizontal footage, plan a padded 9:16 canvas instead of a crop that removes the product.
6. **Generate and check the voice.** Use a prebuilt neural voice. Keep a copy of the exact script text and the voice name. Listen from start to finish and fix mispronunciations. Do not clone a person's voice without written permission. Keep the raw voice file.
7. **Write the captions as WebVTT.** Start with `WEBVTT`, then add cues that follow the voice. Keep each cue to one short line where possible. Put the caption block above the bottom area that platform controls cover. Check spelling and numbers against the script.
8. **Check your build.** Run `ffmpeg -hide_banner -filters` and confirm the filters you plan to use. Download a font you have the right to use and place it in a local `fonts` folder. Make a free test clip before you touch the real footage.
9. **Conform every clip.** Scale, crop or pad each clip to 1080 by 1920 with square pixels and a constant frame rate. Check faces, hands and product text at full size. Name clips in order.
10. **Mix and normalise audio.** Put the voice first. Add music at a low weight or leave it out. Measure loudness, set a target, and check the true peak. Listen on a phone speaker, not only on headphones.
11. **Burn captions and export.** Use the `subtitles` filter with the WebVTT file and the local font. Export an MP4 with H.264 video, AAC audio and fast start. Check the exported file with `ffprobe` for width, height, frame rate, duration and audio channels [S5].
12. **Run the visual and honesty checks.** Watch once with sound on and once with sound off. Check the first frame, the captions, the safe zone, the call to action and the disclosure. Confirm every claim is true and every clip is cleared. Fix the lowest-scoring row first.
13. **Score, post and log.** Use the 12-row scorecard. Post only at 20 points or more with no zero rows. Add the synthetic voice disclosure in the caption or on-screen. Use the platform's AI label where it applies. Record the URL, date and a few real results. Change one variable for the next ad.

## Field experience and case studies

The notes below are our own field experience at Ignisia Labs. They are not platform rules and they are not measured performance claims.

### Prepd: showing a real product with no crew

Prepd is a free meal-planning web app. It works offline, syncs when the connection returns, and runs on a Cloudflare Worker with D1 and on Vercel. It needs no account to try.

Those facts give a code-made ad real material. The ad can show the product on a phone: open the weekly plan, mark a meal, switch on airplane mode, add another meal offline, then reconnect and show it sync. That is a true demonstration of one job. It does not need an actor, a studio or a claim like "the best meal planner".

Our field experience gives three rules for a product like Prepd:

- **Show the screen at phone size.** Record at a size and zoom level where the real interface is readable. Do not shrink a desktop layout into a tall frame. Use letterboxed space for the promise if the product is desktop-only.
- **Show one task, not a tour.** A viewer can understand one action in a few seconds. A tour of every feature teaches nothing and hides the product.
- **Do not stage a result you cannot reproduce.** If the demo says the plan syncs, the recording should show the sync. If a feature is not ready, leave it out of the ad.

### Docket and other service products

Booking and payment tools can use the same pattern. Show a real booking in three shots: choose a time, pay through the hosted checkout, get the confirmation. Do not show a fake card number or a fake customer name. Use test data or a demo account. Keep the clip short enough that the price and the next step are clear.

We do not report views, click-through rates, watch time, conversion rates or sales for these ads in this note. We have no verified numbers for this research note, and a screenshot from one account would not predict another account's results. The templates ask you to record your own numbers after posting and compare only with your own earlier ads.

### What went wrong in our own first builds

The first mistake was a horizontal screen recording cropped to 9:16. The crop cut the side menu and the product name. The fix was to plan the vertical capture before recording. The second mistake was a caption that sat where the platform puts its action buttons. The fix was to raise the caption margin and test on a phone. The third mistake was music that was too loud under the voice. The fix was to lower the music weight before mixing and to listen on a phone speaker.

These are field lessons, not a substitute for checking each platform's current preview. They are also the reason this course scores every ad before posting.

### Research limits

- Platform specs and AI-label rules were read on 2026-12-31 and can change. Recheck the official pages before a campaign.
- This note covers organic short video ads that you make and post yourself. Paid ad policies differ by platform, country and objective. Check the current ad policy before you spend money.
- Fees, quotas and terms for neural voice providers change, and synthetic voice use may be restricted for some voices. Check the provider's terms and consent rules.
- Loudness targets in the FFmpeg documentation are technical defaults, not platform rules. Choose a target, measure the file and listen to the result.
- The 20-point score threshold, the 1080 by 1920 starting canvas and the 15 to 30 second target are our field defaults. They are not industry standards.

## Templates

All eight templates are standalone. Open the one you need, copy it and fill it in for your own ad. They live in `public/courses/code-made-video-ads/templates/`.

| File | What it is for |
|---|---|
| `ad-brief-template.md` | A one-page brief: audience, one promise, proof, call to action, channel, rights and disclosure. Fill it before writing the script. |
| `hook-script-worksheet.md` | A timed script sheet for a 15 to 30 second ad, with columns for hook, proof, demo, call to action, spoken line, on-screen text and shot number. |
| `shot-list.csv` | A spreadsheet-ready shot list with time, visual, source file, licence or permission and safe-zone notes. |
| `caption-style-spec.md` | A spec for caption size, colour, placement, line length and timing, with a WebVTT starter and a checklist. |
| `voice-and-rights-checklist.md` | A release and rights log for footage, music, fonts, voice provider and synthetic voice disclosure. |
| `ad-scorecard.csv` | The 12-row pre-post scorecard with a 0 to 2 scale, weights, threshold and one-line verdict column. |
| `ffmpeg-commands.md` | A copyable command sheet for checking filters, conforming clips, burning captions, mixing audio, encoding and checking the output. Includes the tested path and the optional drawtext path. |
| `posting-checklist.md` | A final checklist for the caption, AI labels, synthetic voice disclosure, link, first comment and results log. |

## Sources

All sources were read on 2026-12-31. Platform help pages and product terms change. Open the link before you rely on a number or rule.

- **[S1]** FFmpeg project, "FFmpeg Filters Documentation" (amix, loudnorm, crop, drawtext, overlay, pad, scale, subtitles). Supports filter behaviour, options and example commands. https://ffmpeg.org/ffmpeg-filters.html (Read 2026-12-31)
- **[S2]** FFmpeg project, "Encode/H.264" (FFmpeg wiki). Supports CRF range, default 23, the 17 to 28 starting range and preset guidance. https://trac.ffmpeg.org/wiki/Encode/H.264 (Read 2026-12-31)
- **[S3]** FFmpeg project, "Encode/AAC" (FFmpeg wiki). Supports the availability of the native AAC encoder and the use of `-b:a`. https://trac.ffmpeg.org/wiki/Encode/AAC (Read 2026-12-31)
- **[S4]** YouTube Help, "Upload YouTube Shorts" (computer). Supports the 3-minute limit, square or vertical aspect ratio, and the copyright claim warning. https://support.google.com/youtube/answer/12779649 (Read 2026-12-31)
- **[S5]** YouTube Help, "YouTube recommended upload encoding settings". Supports MP4, H.264, AAC-LC, the moov atom at the front of the file and 48 kHz audio. https://support.google.com/youtube/answer/1722171 (Read 2026-12-31)
- **[S6]** TikTok Ads Manager Help, "TikTok Auction In-Feed Ads" (last updated June 2026). Supports vertical 9:16 dimensions, file formats, 500 MB limit, 516 kbps minimum, duration, caption behaviour and the variable safe zone. https://ads.tiktok.com/help/article/video-ads-specifications (Read 2026-12-31)
- **[S7]** Meta Business Help Center, "About text overlays and the safe zones for ads in Stories and Reels". Supports 9:16 safe-zone guidance, the bottom 40 percent disclaimer rule and overlay best practices. https://www.facebook.com/business/help/468870969814641 (Read 2026-12-31)
- **[S8]** Instagram Help Center, "Reel size and aspect ratios on Instagram". Supports the 1.91:1 to 9:16 upload range, minimum 30 fps and minimum 720 pixels. https://www.facebook.com/help/instagram/1038071743007909 (Read 2026-12-31)
- **[S9]** W3C, "WebVTT: The Web Video Text Tracks Format" (Working Draft dated 2026-05-20). Supports the UTF-8 requirement, `WEBVTT` header, cue timing syntax and `text/vtt` MIME type. https://www.w3.org/TR/webvtt1/ (Read 2026-12-31)
- **[S10]** MDN Web Docs, "WebVTT API". Supports how text tracks describe captions, subtitles, chapters and metadata and how they attach to media. https://developer.mozilla.org/en-US/docs/Web/API/WebVTT_API (Read 2026-12-31)
- **[S11]** W3C Web Accessibility Initiative, "Understanding Success Criterion 1.2.2: Captions (Prerecorded)". Supports the caption requirement and the inclusion of speakers and meaningful sounds. https://www.w3.org/WAI/WCAG22/Understanding/captions-prerecorded (Read 2026-12-31)
- **[S12]** Google Ads Help, "About the ABCDs of effective video ads". Supports the Attention, Branding, Connection and Direction framework and the guidance to show the brand early and throughout and include one call to action. https://support.google.com/google-ads/answer/14783551 (Read 2026-12-31)
- **[S13]** Google Ads Help, "Creative guidance on YouTube". Supports capturing attention in the first 5 seconds, including a voice-over, featuring the product early and stating a clear benefit. https://support.google.com/google-ads/answer/18061165 (Read 2026-12-31)
- **[S14]** YouTube Help, "Disclosing use of GenAI content". Supports when realistic AI-generated or altered content must be disclosed, how to use the AI use setting, label placement and examples that do or do not need disclosure. https://support.google.com/youtube/answer/14328491 (Read 2026-12-31)
- **[S15]** TikTok Help Center, "About AI-generated content". Supports the creator label, automatic labels and C2PA, the requirement to label realistic AI-generated content, and prohibited uses. https://support.tiktok.com/en/using-tiktok/creating-videos/ai-generated-content (Read 2026-12-31)
- **[S16]** Meta Business Help Center, "About AI info on ads created or edited with generative AI tools". Supports automatic AI info labels, C2PA detection and disclosure rules for social issue, election and political ads. https://business.facebook.com/business/help/1010479435004531 (Read 2026-12-31)
- **[S17]** Microsoft Learn, "Text to speech transparency note" (Azure AI Speech). Supports the disclosure requirement for synthetic voices, editorial control, consent for custom neural voice and the risk of misleading synthetic audio. https://learn.microsoft.com/en-us/azure/foundry/responsible-ai/speech-service/text-to-speech/transparency-note (Read 2026-12-31)
- **[S18]** Google Cloud, "Cloud Text-to-Speech basics". Supports the definition of synthetic speech, voice controls, SSML support and use of generated audio under the platform terms. https://docs.cloud.google.com/text-to-speech/docs/basics (Read 2026-12-31)
- **[S19]** Open Home Foundation, "Piper: Fast and local neural text-to-speech engine" (GitHub repository and README). Supports that Piper is a local neural text-to-speech engine, installs with pip, and that the engine licence is GPL-3.0-or-later with voice models licensed separately. https://github.com/OHF-Voice/piper1-gpl (Read 2026-12-31)
- **[S20]** Open Home Foundation, "Piper command-line interface" (docs/CLI.md). Supports `pip install piper-tts`, `python3 -m piper_tts.download_voices`, and `python3 -m piper_tts -m <voice> -f test.wav -- "text"`; also covers `--data-dir` and binary releases. https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/CLI.md (Read 2026-12-31)
- **[S21]** Open Home Foundation, "Piper voice licensing" (docs/LICENSING.md). Supports that the Piper project grants no licence over voice models, that each voice ships a MODEL_CARD, that most voices are fine-tuned from another voice, and that en_US-lessac-medium is restricted to research use. https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/LICENSING.md (Read 2026-12-31)
- **[S22]** Open Home Foundation, "Piper commercial use" (docs/COMMERCIAL_USE.md). Supports the list of voices whose full training chain permits commercial use, including en_US-kathleen-medium (CC0), and that this is not legal advice. https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/COMMERCIAL_USE.md (Read 2026-12-31)
- **[S23]** Python Package Index, "piper-tts 1.9.2". Supports Python 3.9 or newer, the GPL-3.0-or-later licence and the available Windows, macOS and Linux wheels. https://pypi.org/project/piper-tts (Read 2026-12-31)
