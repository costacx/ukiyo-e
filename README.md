# Ukiyo-e

**A Japanese woodblock print animation skill for AI agents.** Carved black lines, flat colours, skies of wiped ink, striped swells, foam with claws, wood grain and red title plates. The print is made in front of you, one colour at a time, and then it comes alive. All in code: no image generator and no footage.

<p align="center"><a href="https://skillshubmcp.com/en/skill/videos/"><img src="https://raw.githubusercontent.com/costacx/claymation/main/media/skillshub-videos-en.jpg" width="800" alt="SkillsHub MCP: Claude skills for making videos. Styles, skills and tools to create, animate and edit"></a></p>

<p align="center"><b>Looking for many more styles?</b> Visit <a href="https://skillshubmcp.com/en/skill/videos/">SkillsHub MCP</a>: visual styles, skills and tools to create, animate and edit videos with Claude, each one with its own page.</p>

<p align="center"><img src="media/demo.webp" width="300" alt="A round pad rubs the paper and prints a robot in a boat colour by colour. The sea starts to move, night falls, and a great wave brings the signature"></p>

<p align="center"><a href="media/demo.mp4">Watch the full video with sound</a></p>

<p align="center"><img src="media/storyboard.jpg" width="800" alt="Ten frames of the example video"></p>

The storyboard reads from left to right, top row first. A printer's pad rubs the paper, and leaves the black lines. Then come the straw and the greens, the reds, and the blues. The finished print starts to move: a robot rows between two swells. In the second row the sun sets, the moon rises, and the robot lights its lantern. A great wave covers everything, and goes down to show the signature.

## Install

```bash
npx skills add costacx/ukiyo-e
```

Or copy `skills/ukiyo-e/` into your agent's skills folder. In the Claude app, zip that folder and upload it as a skill.

## Ask for it

> Use the ukiyo-e skill. Vertical 6-second video for a ramen restaurant: a steaming bowl is printed colour by colour in front of a red sun, the steam starts to move, and a red plate says "open till late".

> Use the ukiyo-e skill. A small boat crosses big striped waves at sunset, night falls, a lantern lights up, and my logo appears on the moon. 10 seconds, 1080x1920.

More prompts, and a step-by-step guide, in the [mini manual](skills/ukiyo-e/MANUAL.md).

## What it does

- **Prints like a workshop:** a block for each colour, and a hand that rubs the paper.
- **Carved lines** that swell, end in a point, and have small nicks.
- **Bokashi:** ink wiped with a cloth, for skies, seas and shades.
- **Water that runs:** swells in stripes between any two lines, and foam with claws.
- **Day and night** with the same blocks and other inks, lanterns included.
- **Wave-pattern cloth,** title plates, a frame with cut corners, wood grain.
- **MP4 export** in any size, with simple synthesised sounds.

## Frames

| | | |
|---|---|---|
| ![The colours half printed](media/frame-1.jpg) | ![Night, with the lantern lit](media/frame-2.jpg) | ![The signature](media/frame-3.jpg) |

## Second example: ramen

<p align="center"><img src="media/example-2.jpg" width="800" alt="Five frames of the second example. A print of a bowl of ramen, made colour by colour"></p>

A print of a bowl of ramen, made colour by colour. It is short on purpose, so that you can read all its code in one minute: [`ramen.js`](skills/ukiyo-e/examples/ramen.js). [Watch it with sound](media/example-2.mp4). To see it move, copy it over `assets/scene.js`.

## Near the surface

<p align="center"><img src="media/details.jpg" width="800" alt="Four details of the example video at full size"></p>

Four details of the main example at full size, to see how it is made. The numbers behind it, a palette and five ways to begin are in the [style reference](skills/ukiyo-e/references/style.md).

## Try it without an agent

You need Python, Chrome and ffmpeg.

```bash
pip install -r skills/ukiyo-e/scripts/requirements.txt
python3 skills/ukiyo-e/scripts/capture.py skills/ukiyo-e/assets sheet   # contact sheet
python3 skills/ukiyo-e/scripts/capture.py skills/ukiyo-e/assets video   # 1080x1920 MP4
```

To play it live, run `python3 -m http.server -d skills/ukiyo-e/assets` and open `http://localhost:8000`.

## More animation skills

| Skill | Look |
|---|---|
| [claymation](https://github.com/costacx/claymation) | plasticine sculpted by hand, fingerprints included |
| [cubism](https://github.com/costacx/cubism) | front and profile at once, in bold colour planes |
| [linocut](https://github.com/costacx/linocut) | white cuts carved into black ink |
| [pixel-art](https://github.com/costacx/pixel-art) | a true 180x320 grid, dithering and sprites |
| [needle-felting](https://github.com/costacx/needle-felting) | soft wool, fuzzy edges and felt leaves |
| [cardboard](https://github.com/costacx/cardboard) | boxes, tape and corrugated edges in 3D |
| [wooden-puppets](https://github.com/costacx/wooden-puppets) | carved blocks, chipped paint and twisted cord |
| [embroidery](https://github.com/costacx/embroidery) | satin stitch, frayed patches and a needle that sews |
| [cutout](https://github.com/costacx/cutout) | magazine cuttings, halftone dots and ransom-note letters |
| [origami](https://github.com/costacx/origami) | sheets that really fold, cranes and pleated forests |
| [surrealism](https://github.com/costacx/surrealism) | melting shapes, impossible objects and old varnish |
| [post-impressionism](https://github.com/costacx/post-impressionism) | thick strokes that follow a current, painted live |
| [pop-art](https://github.com/costacx/pop-art) | thick ink, dot screens and a big "POW!" |
| [bauhaus](https://github.com/costacx/bauhaus) | circles, squares and triangles that build a poster |
| [rubber-hose](https://github.com/costacx/rubber-hose) | a 1930s cartoon, with its worn film and its own band |
| [watercolor](https://github.com/costacx/watercolor) | a storybook page that takes colour where drops fall |
| [charcoal](https://github.com/costacx/charcoal) | a raw drawing that remembers every former pose |
| [shadow-puppetry](https://github.com/costacx/shadow-puppetry) | leather lace, a trembling flame and soft shadows |
| [german-expressionism](https://github.com/costacx/german-expressionism) | crooked painted streets and a shadow with its own will |
| [sand-animation](https://github.com/costacx/sand-animation) | sand on a lit glass, drawn and swept by a hand |
| [miniature-diorama](https://github.com/costacx/miniature-diorama) | a tiny painted town on a table, under a macro lens |
| [stained-glass](https://github.com/costacx/stained-glass) | coloured glass, lead and a sun that rises behind |
| [mosaic](https://github.com/costacx/mosaic) | small stones that fly in and make a picture |
| [chalkboard](https://github.com/costacx/chalkboard) | chalk, dust and a duster that never cleans well |
| [flipbook](https://github.com/costacx/flipbook) | pencil drawings on paper that a thumb makes run |
| [low-poly](https://github.com/costacx/low-poly) | a faceted world of flat triangles and clean light |
| [kinetic-typography](https://github.com/costacx/kinetic-typography) | words that act what they say |
| [oil-painting](https://github.com/costacx/oil-painting) | thick paint, canvas and a visible brush |
| [ink-wash](https://github.com/costacx/ink-wash) | black ink that spreads on wet rice paper |
| [psychedelic](https://github.com/costacx/psychedelic) | melting posters, liquid letters and colours that vibrate |
| [blacklight](https://github.com/costacx/blacklight) | fluorescent paint that only glows in the dark |
| [steampunk-puppetry](https://github.com/costacx/steampunk-puppetry) | brass, gears, steam and strings |
| [pointillism](https://github.com/costacx/pointillism) | thousands of dots that mix in your eye |
| [art-nouveau](https://github.com/costacx/art-nouveau) | whiplash lines, flowers and golden halos |
| [paper-quilling](https://github.com/costacx/paper-quilling) | rolled strips of paper standing on their edge |
| [voxel-art](https://github.com/costacx/voxel-art) | a world of little cubes, built block by block |

They install the same way: `npx skills add costacx/<name>`.

## Credits

Made by Ricardo Xalma, [CostaCX](https://costacx.com).

MIT licensed. See [NOTICE](NOTICE.md) for the font and the CostaCX brand.

## ¿Hablas español?

<p align="center"><a href="https://skillshubmcp.com/skill/videos/"><img src="https://raw.githubusercontent.com/costacx/claymation/main/media/skillshub-videos-es.jpg" width="800" alt="SkillsHub MCP: skills de Claude para hacer vídeos. Estilos, skills y herramientas para crear, animar y editar"></a></p>

<p align="center"><b>¿Buscas muchos más estilos?</b> Entra en <a href="https://skillshubmcp.com/skill/videos/">SkillsHub MCP</a>: estilos visuales, skills y herramientas para crear, animar y editar vídeos con Claude, cada uno con su ficha.</p>
