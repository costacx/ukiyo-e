# Mini manual

## 1. Make your first print

Copy the `assets` folder, and replace `scene.js` with this:

```js
import { run, ease, ramp, pop, sway } from './stage.js';
import { block, bokashi, key, edge, inside, at, flow, scales, rect, disc, printed, rub, baren, cartouche, label, FRAME, KEY, PAPER, PRUSSIAN, BLUE, PALE, SLATE, RED, ROSE, PINE, STRAW, FOAM, EARTH } from './wood.js';

// 1. the picture, from back to front. t: time since it started to move
function bowl(t) {
  const live = Math.min(1, t);
  block(rect(0, 0, 720, 1280), PAPER);
  inside(FRAME, () => {
    bokashi(rect(0, 0, 720, 1280), PRUSSIAN, 0, 34, 0, 260); bokashi(rect(0, 0, 720, 1280), ROSE, 0, 900, 0, 500);
    block(disc(330, 480, 190), RED); bokashi(disc(330, 480, 190), ROSE, 0, 690, 0, 440);
    // the steam is water that goes up
    for (const [x, late] of [[210, 0], [330, 0.3], [450, 0.6]]) { const a = 26 * sway(t, 2, late) * live; flow(`M${x - 16} 790Q${x - 60 + a} 690 ${x - 10} 600Q${x + 40 - a} 510 ${x} 400`, `M${x + 22} 790Q${x - 16 + a} 690 ${x + 34} 600Q${x + 70 - a} 510 ${x} 400`, [[0, 1, FOAM], [0.55, 1, PALE]], [0, 0.55, 1], 3, t * 3); }
    // table
    block(rect(0, 1040, 720, 240), EARTH); bokashi(rect(0, 1040, 720, 240), KEY, 0, 1280, 0, 1060, 0.7); key('M0 1040H720', 5, { ends: 1 }); key('M0 1100Q300 1084 720 1108M0 1170Q400 1186 720 1160', 2.4);
    // noodles, egg and leaves, behind the edge of the bowl
    for (let i = 0; i < 9; i++) { const d = `M${150 + i * 42} 850Q${170 + i * 44} ${770 - (i % 3) * 14} ${214 + i * 40} 850`; key(d, 24, { ends: 1 }); key(d, 17, { c: STRAW, ends: 1 }); }
    block(disc(250, 800, 56), FOAM); edge(disc(250, 800, 56), 4); block(disc(250, 806, 30), STRAW); edge(disc(250, 806, 30), 3);
    for (const [x, r] of [[452, -0.5], [492, -0.15], [530, 0.2]]) at(x, 840, () => { const d = 'M-20 0Q-44 -90 0 -140Q44 -90 20 0Z'; block(d, PINE); bokashi(d, KEY, 0, 0, 0, -110, 0.6); edge(d, 4); key('M0 0V-116', 2.6); }, { r: r + 0.03 * sway(t, 2, r) * live });
    // the bowl
    const d = 'M104 838H616Q606 1000 470 1050H250Q114 1000 104 838Z'; block(d, PRUSSIAN); scales(d, PRUSSIAN, PALE, 30); bokashi(d, PRUSSIAN, 0, 1050, 0, 900); edge(d, 6); block('M92 820H628V852H92Z', RED); edge('M92 820H628V852H92Z', 4); block('M270 1048H450L438 1080H282Z', RED); edge('M270 1048H450L438 1080H282Z', 4);
    // chopsticks
    at(560, 760, () => { for (const x of [0, 34]) { key(`M${x + 90} -330L${x - 110} 70`, 17, { ends: 0.7 }); key(`M${x + 90} -330L${x - 110} 70`, 10, { c: STRAW, ends: 0.7 }); } }, { r: 0.05 * sway(t, 1) * live });
  });
  edge(FRAME, 7, { ends: 1 }); cartouche('RAMEN', 112, 74, 36);
}
// 2. three rubs: black, warm colours, blues. Then it moves
const INK = [[], [KEY], [KEY, STRAW, EARTH, PINE, FOAM, RED, ROSE], [KEY, STRAW, EARTH, PINE, FOAM, RED, ROSE, PALE, BLUE, SLATE, PRUSSIAN]];
function draw(t) {
  if (t < 2) { const i = Math.min(2, Math.floor(t / 0.65)), hand = rub(ramp(t, i * 0.65, 0.55), () => printed(INK[i], () => bowl(0)), () => printed(INK[i + 1], () => bowl(0))); if (hand) baren(...hand); } else bowl(t - 2);
  const k = pop(t, 2.8, 0.3); if (k) at(360, 1168, () => label('open till late', 0, 0, 50), { s: k });
}
run({ draw, dur: 5, sounds: [[0, 'scratch'], [0.65, 'scratch'], [1.3, 'scratch'], [1.95, 'thud'], [2.8, 'pop'], [3, 'chime']] });
```

Look at it: `python3 scripts/capture.py FOLDER sheet 0.4 0.9 1.6 4`. Render it: `python3 scripts/capture.py FOLDER video`.

The sheet is always 720 wide and 1280 tall, with (0, 0) at the top left. Shapes are SVG paths, such as `'M10 10H200V90Z'`. Angles are in radians.

## 2. The tools

**Colour and line**

| Tool | What it does |
|---|---|
| `block(d, color, alpha)` | flat colour |
| `bokashi(d, color, x, y, X, Y, amount)` | wiped ink: all of it at (x, y), nothing at (X, Y) |
| `glow(x, y, r, color, amount)` | round light, for lanterns and the moon |
| `key(d, width, {c, ends, fat, nick})` | carved line. `ends`: 0 pointed, 1 even. `fat`: where it is thickest. `nick`: how rough |
| `edge(d, width)` | even line, for outlines |

**Water and cloth**

| Tool | What it does |
|---|---|
| `flow(A, B, bands, lines, width, move)` | stripes between two lines. `bands`: `[[from, to, color], …]`, from 0 (line A) to 1 (line B). `lines`: where there is a carved line. Also for steam, hair or smoke |
| `foam(d, size, {n})` | foam along a line, with `n` steps |
| `scales(d, color, other, size)` | cloth with a pattern of waves, inside a shape |

**Shapes** (they give you a path): `rect(x, y, w, h)` · `disc(x, y, r)` · `poly(points)` · `FRAME`

**Words**

| Tool | What it does |
|---|---|
| `cartouche(text, x, y, size, {paper, ink})` | title plate, one letter above another. (x, y) is the middle of its top |
| `label(text, x, y, size, {paper, ink, space})` | plate from left to right. (x, y) is its middle |
| `text(text, x, y, size, color, {space, align})` | words without a plate |

**The workshop**

| Tool | What it does |
|---|---|
| `printed(colors, () => { … })` | the same picture, with only these colours. The rest is still paper |
| `rub(k, before, after)` | the hand goes from the top to the bottom. Where it has passed you see `after`. It gives the place of the hand |
| `baren(x, y)` | the pad of the printer |
| `tint(NIGHT, k, () => { … })` | changes the inks. You can write your own list: `{ [PAPER]: '#f4c9a0' }` |
| `at(x, y, () => { … }, {r, s, sx, sy})` | everything inside goes around (x, y), turned and sized |
| `inside(d, () => { … })` | only what is inside the shape can be seen |

**Time:** `sway(t, every, late)` swings from -1 to 1 · `ramp(t, start, dur)` and `ease(x)` go from 0 to 1 · `pop(t, start, dur)` goes a little too far · `mix(a, b, k)` goes from one value to another.

**Inks ready to use:** `KEY` (black), `PAPER`, `FOAM`, `PRUSSIAN`, `BLUE`, `PALE`, `SLATE`, `RED`, `ROSE`, `STRAW`, `EARTH`, `PINE`, `MINT`

In `run()`, `wood: 0` takes away the grain, and `wood: 1.5` makes it stronger.

## 3. Choose the weather

| To say | Use |
|---|---|
| Calm, welcome | rose horizon, empty sky, short waves in thin lines |
| Energy, risk | two swells that cross, foam in front, tilted subject |
| Morning | rose at the horizon, red disc low, `PAPER` sky |
| Night | `tint(NIGHT, 1, …)`, pale disc, one light in `#ffd584` |
| Rain | thin `key` lines, almost vertical, all with the same tilt, and a dark top |
| Wind | leaves or papers along a curve, cloth and smoke to the same side |
| Hot food, coffee | `flow` for the steam, against a red disc |

## 4. Printing order

Give it as lists. Each one has all the colours of the one before, and some more:

| Step | Colours |
|---|---|
| 1 | `KEY` |
| 2 | `STRAW`, `EARTH`, `PINE`, `FOAM` |
| 3 | `RED`, `ROSE`, `MINT` |
| 4 | `PALE`, `BLUE` |
| 5 | `SLATE`, `PRUSSIAN` |

With three steps or fewer, each one can last a little longer. The last list must have every ink of the picture.

## 5. Prompts to copy

**A restaurant**
> Use the ukiyo-e skill. Vertical 6-second video for a ramen restaurant: a steaming bowl is printed colour by colour in front of a red sun, the steam starts to move, and a red plate says "open till late".

**A trip**
> Use the ukiyo-e skill. A small boat crosses big striped waves at sunset, night falls, a lantern lights up, and my logo appears on the moon. 10 seconds, 1080x1920.

**A car rental**
> Use the ukiyo-e skill. A small red car goes along a coast road, with huge pines in front and a tiny village behind. Wind in the trees. End with my website on a red plate.

**A yoga studio**
> Use the ukiyo-e skill. A person in tree pose on a rock, calm sea, birds in a line. The sky goes from indigo to rose. A vertical plate says "BREATHE".

**A still**
> Use the ukiyo-e skill. One vertical poster for a surf school: a board and a striped wave seen from below, foam at the top, and the title in a red plate.

To correct a result, name the piece and the change: "less foam", "thicker outline on the boat", "more empty sky", "make the mountain smaller".

## 6. If it does not look right

| You see | Do this |
|---|---|
| A modern vector drawing | Lines with pointed `ends`, more inner lines, and `bokashi` in the sky |
| Everything is at the same distance | Something huge cut by the frame, and something tiny at the horizon |
| The foam is a cloud | Make it smaller, with fewer steps, and put it at the foot of the swell |
| The colours are too strong | Use the inks of `wood.js`, and change one large red area to rose |
| A colour never gets printed | It is not in the last list. Add it, or stop using `printed` when the hand has finished |
| Lines tremble too much | Draw the same number of lines in every pose: move things out of the sheet in place of taking them away |
| The steam or the water does not run | Its last number is always the same. Use `t * 3` |
