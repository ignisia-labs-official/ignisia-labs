# FFmpeg command sheet for a 9:16 ad

These commands build a 1080 by 1920 MP4 from clips, a neural voice, a music bed and WebVTT captions. They were tested on FFmpeg 7.0.2 on Linux with two 10-second synthetic source clips, a 20-second sine-wave voice track and a 20-second music bed. The final output was H.264, 1080 by 1920, 30 fps, AAC stereo at 48 kHz. Video and audio were both 20.000000 seconds long. Frames at 3 and 16 seconds were opened to confirm that each caption appeared once.

**Not tested in our build:** the optional `drawtext` command. Our FFmpeg build did not include that filter. Use the subtitle path if yours does not either.

Replace every CAPITAL word with your own file name or value. Run the commands from the project folder that contains the clips, `captions.vtt` and the `fonts` folder.

## Folder layout

```text
ad-project/
  clips/
    clip_01.mp4
    clip_02.mp4
  voice.wav
  voice_norm.wav   (created in step 5)
  music.wav
  captions.vtt
  fonts/
    Manrope.ttf
  out/
```

Create the `out` folder before you start. Keep the original recordings untouched.

## 0. Preflight

```bash
ffmpeg -version
ffmpeg -hide_banner -filters | grep -E 'subtitles|loudnorm|amix|drawtext|overlay'
```

You need `subtitles`, `loudnorm` and `amix`. `drawtext` and `overlay` are optional. If `subtitles` is missing, install a full FFmpeg build with libass, or render caption PNGs and use `overlay`.

## 1. Make a test source (optional)

Use this only to try the pipeline without real footage. It makes a 10-second 1280 by 720 test pattern with a tone.

```bash
ffmpeg -y -f lavfi -i testsrc2=size=1280x720:rate=30 -f lavfi -i sine=frequency=330:sample_rate=48000 -t 10 -c:v libx264 -preset ultrafast -crf 28 -pix_fmt yuv420p -c:a aac clips/SOURCE.mp4
```

## 2. Conform each clip to 1080 by 1920

This scales the source to cover the tall frame, crops the extra from the centre, sets square pixels, drops the original audio and encodes H.264 at 30 fps. Repeat for each clip and change the input and output names.

```bash
ffmpeg -y -i clips/SOURCE.mp4 -t 10 \
  -vf "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,setsar=1" \
  -r 30 -c:v libx264 -preset medium -crf 20 -pix_fmt yuv420p -an clips/clip_01.mp4
```

If you want the whole source visible with borders instead of a crop, replace the video filter with:

```text
scale=1080:1920:force_original_aspect_ratio=decrease,pad=1080:1920:(ow-iw)/2:(oh-ih)/2:black,setsar=1
```

A crop keeps the frame full. Padding keeps the whole source but adds bars. Use a crop for vertical footage and padding for horizontal screen recordings.

## 3. Generate the neural voice and music bed

Generate `voice.wav` in your text-to-speech tool from the approved script. Export it as WAV or a high-quality audio file, 48 kHz if the tool allows it. Put `music.wav` beside it. Make sure both start at the point you expect. This sheet assumes the voice starts at 0 seconds.

## 4. Caption test only: burn captions into one short clip

Put `captions.vtt` and `fonts/Manrope.ttf` in the project folder. This renders the cues onto one clip and lets you check the text before the final mix. **This is a test only.** The `-t 9.5` limit cuts the test output at 9.5 seconds. Do not use `clip_01_text.mp4` in the final mix. For a full-length clip, remove `-t 9.5`; step 6 uses the un-captioned `clips/clip_01.mp4` and `clips/clip_02.mp4` directly.

```bash
ffmpeg -y -i clips/clip_01.mp4 \
  -vf "subtitles=captions.vtt:fontsdir=fonts:force_style='FontName=Manrope,FontSize=18,PrimaryColour=&H00FFFFFF,OutlineColour=&H00000000,BorderStyle=3,Outline=0,Shadow=0,MarginV=90'" \
  -t 9.5 -c:v libx264 -preset medium -crf 20 -pix_fmt yuv420p -an clips/clip_01_text.mp4
```

Open `clips/clip_01_text.mp4` only to inspect the caption style and placement. Leave the full-length clips un-captioned. On a minimal Linux machine, if FFmpeg reports a fontconfig error and the captions are missing, set a fontconfig file before you run the command:

```bash
mkdir -p fonts cache
printf '<?xml version="1.0"?>\n<!DOCTYPE fontconfig SYSTEM "fonts.dtd">\n<fontconfig>\n  <dir>%s/fonts</dir>\n  <cachedir>%s/cache</cachedir>\n</fontconfig>\n' "$PWD" "$PWD" > fonts.conf
export FONTCONFIG_FILE="$PWD/fonts.conf"
```

That is our field fix, not a requirement on every machine. Open a frame from the output and check that the caption is visible.

## 5. Normalise the voice (required before the final mix)

FFmpeg's `loudnorm` filter implements EBU R128 loudness normalisation. This single-pass example targets -14 LUFS integrated, -1 dB true peak and a loudness range of 7. It is a starting target, not a platform rule. Check the current loudness guidance for your platform, and always listen to the result.

```bash
ffmpeg -y -i voice.wav -af "loudnorm=I=-14:TP=-1:LRA=7" -ar 48000 voice_norm.wav
```

Measure the result with:

```bash
ffmpeg -hide_banner -i voice_norm.wav -af "loudnorm=I=-14:TP=-1:LRA=7:print_format=json" -f null -
```

The JSON output shows input and output integrated loudness, true peak and loudness range. If the true peak is above -1 dB, lower the gain before you mix. The final command in step 6 uses `voice_norm.wav`, not `voice.wav`. If you change the loudness settings, rerun both commands so the file you measured is the file you mix.

## 6. Mix, burn captions and encode the final ad

This tested command joins the full-length un-captioned clips, burns the WebVTT captions once, uses the normalised voice, sets music to 0.18 of its source level, mixes voice and music, and writes a fast-start MP4. It uses `clips/clip_01.mp4` and `clips/clip_02.mp4` from step 2, not the test files from step 4. If you have three clips, add `-i clips/clip_03.mp4` and change `concat=n=2` to `n=3`.

```bash
ffmpeg -y -i clips/clip_01.mp4 -i clips/clip_02.mp4 -i voice_norm.wav -i music.wav \
  -filter_complex "[0:v][1:v]concat=n=2:v=1:a=0[v];[v]subtitles=captions.vtt:fontsdir=fonts:force_style='FontName=Manrope,FontSize=18,PrimaryColour=&H00FFFFFF,OutlineColour=&H00000000,BorderStyle=3,Outline=0,Shadow=0,MarginV=90'[vout];[2:a]volume=1.0[voice];[3:a]volume=0.18[music];[voice][music]amix=inputs=2:duration=first:normalize=0[aout]" \
  -map "[vout]" -map "[aout]" -t 20 \
  -c:v libx264 -preset medium -crf 20 -pix_fmt yuv420p -r 30 \
  -c:a aac -b:a 192k -ar 48000 -ac 2 -movflags +faststart out/ad_final.mp4
```

Key parts:

- `concat=n=2:v=1:a=0` joins two video streams and ignores their audio.
- `subtitles=...` burns the captions on the joined video.
- `[2:a]volume=1.0` keeps the voice at full level.
- `[3:a]volume=0.18` lowers the music before mixing.
- `normalize=0` stops `amix` from rescaling the mix. Keep music low and check peaks so the mix does not clip.
- `-t 20` sets the final duration. Set it to your ad length and make sure the voice ends before it.
- `-movflags +faststart` moves the file index to the front for faster playback start.

If the voice is shorter than the video, use `-shortest` instead of `-t` so the ad ends when the voice ends. If the voice is longer than the video, fix the edit or cut the voice. Do not stretch the voice to fit. For the tested layout, the two 10-second clips, the 20-second normalised voice and the 20-second music bed all end at the same point.

## 7. Verify the export

```bash
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,sample_rate,channels -show_entries format=duration,size -of default=noprint_wrappers=1 out/ad_final.mp4
ffmpeg -hide_banner -i out/ad_final.mp4 -af "volumedetect" -vn -f null -
ffmpeg -y -ss 3 -i out/ad_final.mp4 -frames:v 1 -vf scale=360:-1 out/frame_at_3s.png
ffmpeg -y -ss 16 -i out/ad_final.mp4 -frames:v 1 -vf scale=360:-1 out/frame_at_16s.png
```

Check that the video stream is h264, 1080 by 1920, 30 fps, and the audio stream is aac at 48000 Hz with 2 channels. Check that the video and audio `duration` values are within 0.1 seconds of each other and of your planned ad length. In our test both were `20.000000`. Open `frame_at_3s.png` and `frame_at_16s.png` and inspect the captions and safe zone; each cue should appear once, with no doubled text. Then play the full file on a phone with the sound on and again with it muted.

## 8. Optional: drawtext overlay

Only use this if `ffmpeg -hide_banner -filters` lists `drawtext`. Point `fontfile` at a font on your machine. This command was not run in our build.

```bash
ffmpeg -y -i clips/clip_01.mp4 \
  -vf "drawtext=fontfile=/path/to/font.ttf:text='Plan the week in one screen':fontcolor=white:fontsize=64:box=1:boxcolor=black@0.75:boxborderw=24:x=(w-text_w)/2:y=h*0.36" \
  -c:v libx264 -preset medium -crf 20 -pix_fmt yuv420p -an clips/clip_01_drawtext.mp4
```

Open a frame before you use it. Text can overflow the frame if the string is too long, so keep the line short.

## Common errors

| Message or symptom | Likely cause | Fix |
|---|---|---|
| `No such filter: 'drawtext'` | Your FFmpeg build lacks FreeType support. | Use the `subtitles` filter, or install a full build. |
| `No such filter: 'subtitles'` | Your build lacks libass. | Install a full FFmpeg build, or use PNG overlays. |
| `Failed to load fontconfig` or no captions appear | FFmpeg cannot find a font on a minimal machine. | Use `fontsdir=fonts` and the `FONTCONFIG_FILE` setup in step 4. |
| Captions appear at the wrong time after concat | Cue times do not match the joined timeline. | Rewrite the cue times for the final timeline, then rerun step 6. |
| Audio clips or sounds harsh | Music level too high, or `normalize=0` with loud inputs. | Lower `volume=0.18`, normalise the voice, and check `volumedetect`. |
| File will not upload or plays with no picture | Wrong codec, odd dimensions or a long index. | Use the settings in step 6: libx264, yuv420p, 1080 by 1920, AAC, `+faststart`. |
| Colons or quotes break the filter | Shell quoting or special characters in text. | Avoid colons and apostrophes in `drawtext` text, or use the WebVTT path. |

## Credit and licence

FFmpeg is free software. Keep the licence of the font, footage, music and voice with the project. This sheet is a technical helper, not a rights clearance.
