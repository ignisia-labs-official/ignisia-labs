# Caption style spec

One spec for every code-made ad. Fill the values once, use them in the `subtitles` filter, then check one real frame from the exported file.

## Frame and placement

- **Canvas:** 1080 by 1920 pixels, 9:16
- **Font:** Manrope, or another font you have the right to use
- **Caption anchor:** bottom centre, raised above the platform controls
- **Vertical margin (MarginV):** 90 to 140 pixels as a starting point. Increase it if captions sit near the bottom 25 percent.
- **Side margin:** at least 90 pixels on each side
- **Maximum lines per cue:** 2
- **Maximum characters per line:** 32 to 36 for a bold 54 to 68 pixel font. Check the longest cue on a phone, not only on a desktop monitor.
- **Case:** sentence case. Do not use all capitals for a full sentence.
- **Punctuation:** keep it. It tells the viewer where the sentence ends.
- **Emoji:** avoid. They can render as empty boxes or change size between players.

## Colour and contrast

Use one of these combinations and check it on the brightest and darkest frame of the ad.

| Element | Suggested value | Check |
|---|---|---|
| Fill | White `#FFFFFF` | Readable on both bright and dark footage |
| Plate or outline | Black `#000000` at 75 to 100 percent | Keeps letters separate from the picture |
| Highlight word | Flame orange `#F3A850` or `#FFD166` | Use for one word at most, and only if contrast is still strong |
| Synthetic voice note | White at 80 percent or higher | Small but still readable at phone size |

A solid box behind the text is usually easier to read than a thin outline over busy footage.

## ASS style string for FFmpeg

This is the line used in the tested command sheet. The colours are in ASS format: `&H00FFFFFF` is white and `&H00000000` is black.

```text
FontName=Manrope,FontSize=18,PrimaryColour=&H00FFFFFF,OutlineColour=&H00000000,BorderStyle=3,Outline=0,Shadow=0,MarginV=90
```

- `BorderStyle=3` draws an opaque box behind the text.
- `Outline=0` and `Shadow=0` keep the box clean. Use a thin outline if you prefer no box.
- `FontSize=18` is an ASS relative size. It gives a large caption on a 1080 by 1920 canvas in our test. Check your own frame.
- `MarginV=90` raises the caption from the bottom edge.
- The font must be available to FFmpeg. Put it in a local `fonts` folder and add `fontsdir=fonts` to the filter.

## WebVTT starter

Save as `captions.vtt` in UTF-8. The file must start with `WEBVTT`. Cue end times must be later than start times. Keep cue text to the spoken line, with no extra commentary.

```text
WEBVTT

00:00.000 --> 00:02.400
Still planning every meal by hand?

00:02.400 --> 00:06.000
Plan the week in one screen.

00:06.000 --> 00:09.500
Works without a signal.

00:09.500 --> 00:13.000
Add a meal offline. It syncs when you are back.

00:13.000 --> 00:17.000
No account needed to try.

00:17.000 --> 00:20.000
Try Prepd free. Link in bio.
```

## Caption checklist

- [ ] Every spoken line appears in a cue. No spoken line is missing.
- [ ] Every cue matches the voice in wording and number.
- [ ] No cue shows for less than about one second, unless it is one short word.
- [ ] No cue runs past the end of the audio.
- [ ] The longest cue fits on two lines inside the safe zone.
- [ ] The caption does not cover a face, the product name or the main action.
- [ ] The caption is readable when the video is viewed at phone size with sound off.
- [ ] A synthetic voice disclosure is visible on screen or in the post caption.
- [ ] Punctuation, product name and price are correct.
- [ ] One exported frame has been opened and checked.

## Optional on-screen text that is not a caption

Use a separate cue or a `drawtext` overlay for the hook and the call to action only if it does not repeat the caption in the same spot. Two blocks of text moving at once is hard to read. If the caption already carries the hook, let it carry the hook.

**Spec owner:** ____________________  **Last checked on a phone:** ____________________
