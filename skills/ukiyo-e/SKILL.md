---
name: ukiyo-e
description: >-
  Builds Japanese woodblock print animations, videos, posters and lettering in code: carved black lines, flat colours,
  bokashi skies, striped waves, clawed foam, wood grain and red title plates, printed colour by colour and exported as
  MP4 (vertical 9:16 or any size). Use when something should look like ukiyo-e, a Japanese print or an Edo woodcut, or
  when the user asks for estampa japonesa, grabado japonés u olas japonesas. Not for anime, manga, ink wash, black and
  white linocut, or copies of known prints.
license: MIT
metadata:
  author: Ricardo Xalma (CostaCX)
  version: "1.1.0"
---

# Ukiyo-e

A woodblock print is **a drawing in black, and a few flat colours pressed on top by hand**. `assets/wood.js` has the blocks, the lines, the water and the printer, `assets/stage.js` the paper and the clock, and `assets/scene.js` a finished example.

Answer, and write the lettering, in the user's language.

## The seven rules

1. **Line first.** The picture must work in black only. Outlines of 4 to 6, inner lines of 2 to 3, always tapered.
2. **Eight inks at most,** and they are soft: indigo, two pale blues, slate, one red, straw, pine green, rose. Red is the smallest area.
3. **Shade is wiped ink** (`bokashi`), and only in a few places: top of the sky, horizon, bottom of the water, one side of an object. No shadows, no highlights.
4. **Near is huge, far is tiny.** Cut something with the frame in the foreground, and put the mountain or the sails very small behind.
5. **Leave empty paper.** Sky with nothing in it is part of the picture.
6. **Water is stripes.** Swells between two lines with `flow`, and foam only where water breaks.
7. **Frame, title plate and seal.** One plate, one seal, away from the subject.

## Steps

1. **Choose the scene:** one subject, one force that moves it (wind, sea, rain, steam), one thing in the distance.
2. **Copy** `assets/` to a working folder. Rewrite `scene.js` for the user's subject: it is a CostaCX example, so change the character, the words, the seal and the signature.
3. **Write one function that draws the whole print,** `print(t)`, back to front, using only the inks of `wood.js`. An ink of your own must be added to one of the lists of the printing.
4. **Print it:** lists of colours, from black to indigo, with `rub` and `printed`. Then let `t` run.
5. **Contact sheet:** `python3 scripts/capture.py FOLDER sheet 1 3 5`. Look at one frame at full size too: `sheet 3 --size 1080x1920 --stills`.
6. **Video:** `python3 scripts/capture.py FOLDER video` writes `video.mp4` with sound. Watch it before delivering it.

`MANUAL.md` has every tool, a worked example and ready-made prompts.

`references/style.md` has the numbers behind the look, a palette, times and five subjects: read it before you choose colours and speeds. `examples/ramen.js` is a second, shorter scene.

## How it moves

- **Everything swings with `sway(t, seconds, late)`,** each thing with its own delay. Between 2 and 3 seconds for the sea, less for small things.
- **Start softly:** multiply the swing by `Math.min(1, t)` when the print comes alive.
- **Water runs inside its stripes:** the last number of `flow`, `t * 3`.
- **The hand of the printer:** half a second for each colour, and a thud when it ends.
- **Night falls** with `tint(NIGHT, k, …)` in about one second: the sun goes down, then the moon rises, never both.
- **Change scene** with a great wave that goes up and comes down, or by printing the next picture.

## Before rendering

- [ ] With only black printed, the subject is recognised.
- [ ] Red is in three places at most.
- [ ] The foam does not hide the face or the words.
- [ ] The words of the plate can be read: up to nine letters in vertical.
- [ ] For vertical social video: nothing important against the right edge or in the bottom fifth, except the signature.

## Do not

- Copy a known print, its great wave, its bridge or its actors. Use the technique in a scene of your own.
- Invent Japanese or Chinese characters, or put the signature or seal of an artist. Use the user's words, and a seal with the user's own sign.
- Use geishas, samurai or temples just because the style is Japanese. The subject is the user's.
- Leave "COSTACX", its robot, its seal or its website in someone else's video.

## Requirements

`pip install -r scripts/requirements.txt`, Chrome or Chromium, and ffmpeg. The font is included, so it works offline. It has the letters of the western European languages.
