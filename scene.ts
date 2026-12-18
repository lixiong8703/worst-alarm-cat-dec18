// scene.ts — "World's Worst Alarm Clock: Wake the Cat"
// One caption-free picture, no text, no digits, no letters anywhere:
// a tiny red alarm clock throws everything it has (rattling bells,
// megaphone, mallet, shouting, sweat) at a huge orange cat who is
// blissfully asleep on its back, dreaming of fish. Original characters.
import { Canvas, hex, type C } from "./raster.ts";

const INK = hex("#232946");
const WHITE = hex("#ffffff");
const CREAM = hex("#fff3d6");
const ORANGE = hex("#f59a3c");
const ORANGE_D = hex("#d97a1f");
const ORANGE_L = hex("#ffb45e");
const BELLY = hex("#ffe8c8");
const PINK = hex("#ff9db0");
const RED = hex("#e63946");
const RED_D = hex("#b81f30");
const GOLD = hex("#ffc53d");
const GOLD_D = hex("#e09a1f");
const TEAL = hex("#2a9d8f");
const TEAL_D = hex("#1f7a6e");
const SKY_BUBBLE = hex("#cfe8ff");

export function drawScene(): Canvas {
  const g = new Canvas();

  // ---------- night room ----------
  g.vgrad(0, 730, hex("#1b2547"), hex("#33406e"));
  g.rect(0, 730, 1024, 294, hex("#3d2c4e")); // floor
  g.rect(0, 722, 1024, 10, hex("#2a3358")); // skirting
  // rug: big warm oval the whole joke sits on
  g.ellipse(540, 880, 500, 138, hex("#6d3b5e"));
  g.ellipse(540, 880, 452, 118, hex("#8a4a6b"));
  g.ellipse(540, 880, 398, 98, hex("#a35a74"));
  for (let i = 0; i < 14; i++) { // rug dots
    const a = i * Math.PI / 7;
    g.circle(540 + 425 * Math.cos(a), 880 + 108 * Math.sin(a), 9, hex("#f2c14e"), 0.75);
  }
  // round window with crescent moon, top-left
  g.circle(158, 168, 118, hex("#141c38"));
  g.circle(158, 168, 106, hex("#24335f"));
  g.circle(190, 140, 46, hex("#ffe9a8")); // moon
  g.circle(214, 126, 40, hex("#24335f")); // crescent cut
  for (const [sx, sy, sr] of [[96, 110, 7], [120, 216, 6], [228, 216, 7], [84, 178, 5], [246, 168, 5]] as const)
    g.star(sx, sy, sr, hex("#ffe9a8"), 0.9);
  g.ring(158, 168, 112, 14, hex("#5b4a7a"));
  g.line(158, 62, 158, 274, 10, hex("#5b4a7a"));
  g.line(52, 168, 264, 168, 10, hex("#5b4a7a"));
  // wall stars (sleep symbols, no letters)
  for (const [sx, sy, sr] of [[420, 110, 10], [540, 70, 8], [940, 90, 11], [880, 210, 8],
                              [350, 210, 7], [640, 140, 7], [980, 330, 8], [60, 360, 8]] as const)
    g.star(sx, sy, sr, hex("#ffe9a8"), 0.55);

  // ---------- the cat (huge, right; head centre, body sprawling right) ----------
  // pillow under the head, wide enough to peek out on both sides
  g.ellipse(560, 716, 238, 82, INK);
  g.ellipse(560, 708, 234, 78, TEAL);
  g.ellipse(560, 692, 206, 60, hex("#35b3a2"));
  for (const [dx, dy] of [[-170, 2], [-96, 22], [96, 22], [172, 0], [-150, -22], [152, -24]] as const)
    g.circle(560 + dx, 704 + dy, 11, hex("#ffe9a8"), 0.85);
  g.circle(336, 708, 24, TEAL_D); g.circle(784, 708, 24, TEAL_D); // pillow corners

  // tail curling high at the far right against the dark wall, tip flopped
  g.curve(948, 830, 1022, 680, 966, 500, 60, INK);
  g.curve(948, 830, 1022, 680, 966, 500, 47, ORANGE);
  g.curve(986, 668, 1002, 620, 990, 566, 49, ORANGE_D);
  g.curve(966, 500, 946, 446, 888, 436, 46, INK);
  g.curve(966, 500, 946, 446, 888, 436, 35, ORANGE_L);
  g.curve(934, 462, 916, 446, 896, 440, 37, ORANGE_D);

  // body: vast sprawled oval, belly up
  g.ellipse(724, 778, 308, 176, INK, 1, -0.05);
  g.ellipse(724, 770, 300, 168, ORANGE, 1, -0.05);
  g.ellipse(700, 800, 214, 118, BELLY, 1, -0.05); // cream belly
  g.ellipse(660, 742, 120, 52, hex("#fff6e3"), 0.9, -0.1); // belly highlight
  // back stripes peeking over the top edge
  for (const [sx, sy, r] of [[560, 648, 0.5], [660, 622, 0.2], [768, 622, -0.15], [868, 652, -0.45]] as const)
    g.ellipse(sx, sy, 17, 42, ORANGE_D, 0.9, r);
  // hind leg kicked up in the air, utterly relaxed
  g.curve(884, 760, 946, 668, 916, 600, 76, INK);
  g.curve(884, 760, 946, 668, 916, 600, 62, ORANGE);
  g.ellipse(910, 586, 52, 40, INK, 1, 0.5);
  g.ellipse(910, 582, 46, 35, ORANGE_L, 1, 0.5);
  for (const [tx, ty] of [[884, 562], [912, 552], [938, 566]] as const)
    g.circle(tx, ty, 13, PINK); // toe beans
  g.ellipse(910, 592, 20, 15, PINK);
  // other hind paw flopped on the rug
  g.ellipse(966, 918, 74, 38, INK, 1, -0.15);
  g.ellipse(966, 912, 68, 33, ORANGE, 1, -0.15);
  for (const dx of [-38, -6, 28]) g.line(966 + dx, 892, 966 + dx, 916, 6, ORANGE_D);

  // head: big round, sunk into the pillow
  const HX = 566, HY = 556;
  // ears (one upright, one flopped flat over the noisy side)
  g.poly([[HX - 118, HY - 78], [HX - 132, HY - 196], [HX - 30, HY - 128]], INK);
  g.poly([[HX - 108, HY - 88], [HX - 118, HY - 182], [HX - 40, HY - 122]], ORANGE);
  g.poly([[HX - 100, HY - 104], [HX - 106, HY - 160], [HX - 56, HY - 118]], PINK);
  g.poly([[HX + 44, HY - 128], [HX + 150, HY - 168], [HX + 128, HY - 62]], INK);
  g.poly([[HX + 52, HY - 120], [HX + 138, HY - 156], [HX + 120, HY - 70]], ORANGE);
  g.poly([[HX + 68, HY - 114], [HX + 122, HY - 140], [HX + 110, HY - 84]], PINK);
  g.circle(HX, HY, 150, INK);
  g.circle(HX, HY - 6, 144, ORANGE);
  g.ellipse(HX - 52, HY - 84, 74, 44, ORANGE_L, 0.85, -0.4); // head highlight
  // forehead stripes
  for (const dx of [-44, 0, 44]) g.ellipse(HX + dx, HY - 118, 11, 30, ORANGE_D, 0.9, dx * 0.004);
  // muzzle + blissful face
  g.ellipse(HX, HY + 62, 88, 58, BELLY);
  // closed happy eyes (arcs), brows serene
  g.arc(HX - 62, HY + 6, 30, Math.PI * 1.08, Math.PI * 1.92, 11, INK);
  g.arc(HX + 62, HY + 6, 30, Math.PI * 1.08, Math.PI * 1.92, 11, INK);
  // tiny nose + contented w-mouth
  g.poly([[HX - 15, HY + 38], [HX + 15, HY + 38], [HX, HY + 56]], hex("#e56b8c"));
  g.arc(HX - 20, HY + 52, 21, Math.PI * 0.08, Math.PI * 0.92, 8, INK);
  g.arc(HX + 20, HY + 52, 21, Math.PI * 0.08, Math.PI * 0.92, 8, INK);
  g.circle(HX - 108, HY + 52, 24, PINK, 0.75); // blush
  g.circle(HX + 108, HY + 52, 24, PINK, 0.75);
  // whiskers, drooping with sleep (shorter on the noisy side)
  for (let i = 0; i < 3; i++) {
    g.curve(HX - 66, HY + 48 + i * 15, HX - 118, HY + 42 + i * 20,
            HX - 152, HY + 56 + i * 26, 5, WHITE, 0.85);
    g.curve(HX + 66, HY + 48 + i * 15, HX + 140, HY + 40 + i * 22,
            HX + 196, HY + 58 + i * 30, 5, WHITE, 0.85);
  }
  // front paw pressed over the ear nearest the clock: plugging out the noise
  g.curve(472, 734, 396, 628, 436, 492, 68, INK);
  g.curve(472, 734, 396, 628, 436, 492, 55, ORANGE);
  g.ellipse(440, 478, 47, 39, INK, 1, -0.55);
  g.ellipse(440, 474, 41, 33, ORANGE_L, 1, -0.55);
  for (const [tx, ty] of [[416, 454], [444, 446], [470, 458]] as const)
    g.circle(tx, ty, 11, PINK);
  // other front paw hugging the pillow edge
  g.curve(648, 736, 706, 700, 724, 648, 62, INK);
  g.curve(648, 736, 706, 700, 724, 648, 50, ORANGE);
  g.ellipse(728, 640, 40, 33, INK, 1, 0.4);
  g.ellipse(728, 636, 34, 28, ORANGE_L, 1, 0.4);
  for (const dx of [-16, 4, 22]) g.line(728 + dx, 618, 728 + dx, 640, 6, ORANGE_D);
  // breath bubble at the nose, growing and shrinking in its sleep
  g.ring(HX + 34, HY + 66, 17, 5, SKY_BUBBLE, 0.95);
  g.circle(HX + 28, HY + 58, 5, WHITE, 0.9);

  // dream bubble: the cat is dreaming of a fish supper (shapes only)
  g.circle(612, 372, 15, SKY_BUBBLE, 0.9);
  g.circle(648, 330, 22, SKY_BUBBLE, 0.9);
  const BX = 800, BY = 252;
  g.ellipse(BX, BY, 172, 112, INK);
  g.ellipse(BX, BY - 4, 164, 104, SKY_BUBBLE);
  g.circle(BX - 118, BY - 34, 52, SKY_BUBBLE);
  g.circle(BX + 112, BY - 44, 58, SKY_BUBBLE);
  g.circle(BX + 30, BY - 78, 56, SKY_BUBBLE);
  // the dreamed fish on a plate
  g.ellipse(BX, BY + 52, 104, 26, WHITE);
  g.ellipse(BX, BY + 48, 88, 20, hex("#dce9f5"));
  g.ellipse(BX - 8, BY + 6, 84, 42, hex("#4aa8d8"));
  g.poly([[BX + 66, BY + 6], [BX + 122, BY - 34], [BX + 122, BY + 44]], hex("#2f7fb8"));
  g.ellipse(BX - 34, BY - 4, 40, 24, hex("#7cc4e8"), 0.9, -0.3);
  g.circle(BX - 58, BY - 8, 9, INK);
  g.circle(BX - 55, BY - 11, 3.5, WHITE);
  g.arc(BX - 22, BY + 4, 30, Math.PI * 1.25, Math.PI * 1.8, 7, hex("#2f7fb8"));
  g.star(BX - 118, BY - 52, 13, GOLD);
  g.star(BX + 128, BY + 30, 11, GOLD);
  g.star(BX + 96, BY - 66, 9, GOLD);

  // ---------- the alarm clock (small, left, losing its mind) ----------
  const CX = 222, CY = 628, CR = 112;
  g.ellipse(CX + 6, 912, 150, 30, hex("#2c1f3d"), 0.65); // shadow
  // big overturned bucket + spilt water: already tried that. Cat stayed dry.
  g.ellipse(84, 942, 112, 24, hex("#7cc4e8"), 0.9); // puddle
  g.ellipse(166, 958, 60, 15, hex("#a8dcf2"), 0.9);
  g.ellipse(70, 936, 66, 15, hex("#a8dcf2"), 0.8);
  for (const [dx, dy, r] of [[196, 932, 8], [232, 948, 6], [150, 916, 6]] as const)
    g.circle(dx, dy, r, hex("#a8dcf2"), 0.85); // splashes that fell short
  g.poly([[10, 816], [130, 816], [114, 936], [26, 936]], INK); // bucket outline
  g.poly([[16, 822], [124, 822], [108, 930], [32, 930]], hex("#5b8dd9"));
  g.poly([[16, 822], [124, 822], [118, 870], [22, 870]], hex("#7aa8e8")); // band
  g.poly([[84, 822], [124, 822], [108, 930], [84, 930]], hex("#4a76c4"), 0.65); // shade
  g.ellipse(70, 822, 55, 15, INK);
  g.ellipse(70, 820, 50, 12, hex("#dce9f5")); // empty rim
  g.ellipse(70, 820, 38, 8, hex("#9db8d9")); // hollow inside
  g.arc(70, 830, 58, Math.PI * 1.04, Math.PI * 1.96, 9, hex("#3d6db3")); // handle
  g.drop(142, 884, 11, hex("#7cc4e8")); // last drips off the rim
  g.drop(128, 916, 9, hex("#7cc4e8"));

  // legs: one planted, one kicking the air in frustration
  g.line(CX - 52, CY + 96, CX - 78, 884, 26, INK);
  g.line(CX - 52, CY + 96, CX - 78, 884, 18, RED_D);
  g.ellipse(CX - 88, 896, 42, 20, INK);
  g.ellipse(CX - 88, 892, 38, 17, hex("#37406b"));
  g.curve(CX + 56, CY + 92, CX + 128, CY + 150, CX + 104, CY + 214, 26, INK);
  g.curve(CX + 56, CY + 92, CX + 128, CY + 150, CX + 104, CY + 214, 18, RED_D);
  g.ellipse(CX + 98, CY + 228, 42, 20, INK, 1, 0.7);
  g.ellipse(CX + 98, CY + 224, 38, 17, hex("#37406b"), 1, 0.7);
  // motion arcs by the kicking foot
  g.arc(CX + 118, CY + 216, 52, -0.5, 0.9, 7, GOLD, 0.85);
  g.arc(CX + 118, CY + 216, 74, -0.35, 0.75, 6, GOLD, 0.55);

  // left arm swinging a mallet that is landing ON its own left bell
  g.curve(CX - 96, CY - 6, CX - 172, CY - 40, 58, 520, 30, INK);
  g.curve(CX - 96, CY - 6, CX - 172, CY - 40, 58, 520, 21, RED);
  g.line(58, 520, 90, 460, 21, INK); // mallet handle (head drawn over the bell below)
  g.line(58, 520, 90, 460, 14, hex("#8a5a34"));
  g.circle(58, 520, 21, INK);
  g.circle(58, 520, 16, hex("#ffd9a0")); // glove hand gripping the handle

  // bells, rattling so hard they leave ghost copies
  for (const s of [-1, 1]) {
    const bx = CX + s * 82, by = CY - 118;
    g.line(CX + s * 40, CY - 92, bx, by + 16, 16, GOLD_D); // bell strut
    for (const [off, a] of [[-17, 0.22], [17, 0.22], [0, 1]] as const) {
      g.ellipse(bx + off, by, 56, 40, GOLD, a, s * 0.55);
      g.ellipse(bx + off - 12, by - 12, 26, 15, hex("#ffe29a"), a * 0.9, s * 0.55);
    }
    g.circle(bx + s * 34, by - 26, 13, RED); // bell knob
    // rattle arcs
    g.arc(bx, by - 6, 78, s < 0 ? Math.PI * 0.95 : Math.PI * 1.55,
          s < 0 ? Math.PI * 1.45 : Math.PI * 2.05, 8, GOLD, 0.9);
    g.arc(bx, by - 6, 98, s < 0 ? Math.PI * 1.02 : Math.PI * 1.62,
          s < 0 ? Math.PI * 1.38 : Math.PI * 1.98, 6, GOLD, 0.55);
  }
  // hammer between the bells, mid-blur
  g.line(CX, CY - 104, CX - 30, CY - 158, 13, GOLD_D, 0.45);
  g.line(CX, CY - 104, CX + 30, CY - 158, 13, GOLD_D, 0.45);
  g.line(CX, CY - 104, CX, CY - 164, 13, GOLD_D);
  g.circle(CX, CY - 170, 17, RED);
  // mallet head landing ON the left bell, drawn over it so the contact reads
  g.ellipse(100, 448, 47, 33, INK, 1, 0.65);
  g.ellipse(100, 448, 41, 27, hex("#b07a45"), 1, 0.65);
  g.ellipse(86, 434, 24, 13, hex("#c98f57"), 1, 0.65); // head highlight
  g.line(78, 424, 118, 466, 7, hex("#8a5a34"), 0.8); // wood grain
  // impact starburst at the contact point
  for (const [x1, y1, x2, y2] of [[138, 448, 136, 416], [152, 458, 170, 434],
                                  [128, 442, 112, 414]] as const)
    g.line(x1, y1, x2, y2, 8, GOLD, 0.95); // short strike rays
  g.star(140, 472, 30, GOLD);
  g.star(140, 472, 16, WHITE);
  g.star(186, 424, 11, GOLD, 0.9);

  // body: red rim, cream face, tick dots only (no digits)
  g.circle(CX, CY, CR + 8, INK);
  g.circle(CX, CY, CR, RED);
  g.ellipse(CX - 44, CY - 58, 52, 30, hex("#ff7a85"), 0.8, -0.6); // rim shine
  g.circle(CX, CY, CR - 26, CREAM);
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6;
    g.circle(CX + (CR - 42) * Math.cos(a), CY + (CR - 42) * Math.sin(a),
             i % 3 === 0 ? 7 : 4.5, INK);
  }
  // hands: nearly seven, and nobody is listening
  g.line(CX, CY - 14, CX - 34, CY - 52, 11, INK);
  g.line(CX, CY - 14, CX + 44, CY - 30, 8, INK);
  g.circle(CX, CY - 14, 10, RED_D);
  // face: squeezed-shut shouting eyes, angled brows
  g.line(CX - 58, CY - 34, CX - 26, CY - 22, 10, INK);
  g.line(CX - 58, CY - 12, CX - 26, CY - 22, 10, INK);
  g.line(CX + 58, CY - 34, CX + 26, CY - 22, 10, INK);
  g.line(CX + 58, CY - 12, CX + 26, CY - 22, 10, INK);
  g.line(CX - 62, CY - 52, CX - 24, CY - 40, 11, INK); // angry brows
  g.line(CX + 62, CY - 52, CX + 24, CY - 40, 11, INK);
  // huge open shouting mouth with tongue and one tooth
  g.ellipse(CX, CY + 44, 42, 38, INK);
  g.ellipse(CX, CY + 46, 36, 32, hex("#7c2434"));
  g.ellipse(CX, CY + 62, 24, 15, hex("#ff8fa3")); // tongue
  g.rrect(CX - 22, CY + 14, 20, 18, 5, WHITE); // tooth
  g.circle(CX - 72, CY + 30, 17, hex("#ffb09a"), 0.9); // strained cheeks
  g.circle(CX + 72, CY + 30, 17, hex("#ffb09a"), 0.9);
  // sweat flying off in every direction
  for (const [dx, dy, s] of [[-140, -30, 14], [-118, 44, 12], [128, -70, 14],
                             [138, 30, 11], [76, -158, 13]] as const)
    g.drop(CX + dx, CY + dy, s, hex("#7cc4e8"));

  // right arm: megaphone angled up at the cat's paw-plugged ear,
  // stopping short of the face so both blissful closed eyes stay visible
  g.curve(CX + 92, CY + 22, CX + 138, CY + 6, CX + 132, CY - 38, 30, INK);
  g.curve(CX + 92, CY + 22, CX + 138, CY + 6, CX + 132, CY - 38, 21, RED);
  // cone from mouthpiece (338,572) to wide end centred (405,505)
  g.poly([[328, 562], [370, 470], [440, 540], [348, 582]], INK);
  g.poly([[334, 562], [374, 478], [432, 536], [348, 576]], hex("#ffd23e"));
  g.poly([[352, 548], [384, 492], [400, 504], [366, 558]], hex("#ffe29a")); // cone shine
  g.ellipse(405, 505, 52, 16, INK, 1, 0.785); // rim, tilted to the cone axis
  g.ellipse(405, 505, 45, 11, hex("#b81f30"), 1, 0.785);
  g.ellipse(405, 505, 32, 6, hex("#7c2434"), 1, 0.785);
  g.circle(340, 574, 15, RED_D); // mouthpiece
  g.circle(CX + 132, CY - 38, 21, INK);
  g.circle(CX + 132, CY - 38, 16, hex("#ffd9a0")); // glove hand gripping

  // sound waves blasting up-right... and fizzling at the plugged ear
  for (const [r, a, w] of [[34, 0.95, 10], [62, 0.8, 9], [90, 0.55, 8]] as const)
    g.arc(405, 505, r, -1.38, -0.18, w, GOLD, a);
  // the waves bounce off as harmless little stars by the plugged ear
  g.star(478, 420, 14, GOLD, 0.95);
  g.star(420, 404, 10, GOLD, 0.8);
  g.star(512, 468, 9, GOLD, 0.7);

  return g;
}
