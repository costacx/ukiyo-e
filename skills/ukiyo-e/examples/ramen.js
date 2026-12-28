// ramen.js: second example. A print of a bowl of ramen, made colour by colour. Copy it over assets/scene.js to see it.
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
