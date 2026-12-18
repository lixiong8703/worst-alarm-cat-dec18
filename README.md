# World's Worst Alarm Clock: Wake the Cat

[![make.fun](https://make.fun/badge/u-kiencx-world-s-worst-alarm-clock-wake-the-cat-9ad66ac3.svg)](https://make.fun/c/u-kiencx-world-s-worst-alarm-clock-wake-the-cat-9ad66ac3)
[![rank](https://make.fun/badge/u-kiencx-world-s-worst-alarm-clock-wake-the-cat-9ad66ac3/lixiong8703/worst-alarm-cat-dec18/rank.svg)](https://make.fun/c/u-kiencx-world-s-worst-alarm-clock-wake-the-cat-9ad66ac3)
[![reward](https://make.fun/badge/u-kiencx-world-s-worst-alarm-clock-wake-the-cat-9ad66ac3/lixiong8703/worst-alarm-cat-dec18/reward.svg)](https://make.fun/c/u-kiencx-world-s-worst-alarm-clock-wake-the-cat-9ad66ac3)

An original 1024×1024 caption-free picture: a tiny red alarm clock throws
everything it has at a huge orange cat — bells rattling into ghost copies,
a mallet raised against its own bell, a megaphone aimed at the cat's ear,
sweat flying, one foot kicking the air, an overturned bucket already
emptied in vain. The cat, sprawled belly-up on a pillow, calmly plugs one
ear with a paw, breathes a sleep bubble, and dreams of a fish supper.
No text, no digits, no letters anywhere (the clock face uses tick dots);
sleep is told with a crescent moon, stars, and the dream bubble.

## How it meets the brief

- **Instant gag:** small-and-frantic versus huge-and-serene; the size
  contrast and the paw plugged over the ear read at a glance.
- **Exaggerated poses:** the clock rattles, shouts (squeezed-shut eyes,
  wide-open mouth), sweats and kicks; the cat is sunk into its pillow,
  belly up, one hind paw flopped in the air.
- **Original characters:** both are invented for this picture, drawn
  procedurally shape by shape — no clip art, no borrowed characters.
- **Clean composition:** one night-room scene, two silhouettes, a round
  window and a dream bubble as the only background storytelling.

## Run

```sh
node main.ts   # writes $MAKEFUN_OUTPUT_DIR/entry.png (default /output/entry.png)
```

Zero dependencies: `raster.ts` is a hand-rolled deterministic rasterizer
(signed-distance shapes with anti-aliasing) plus a hand-written PNG
encoder, `scene.ts` draws the picture, and `main.ts` self-checks the
1024×1024 / 1 MiB gate and verifies the file by reading it back.
Two runs produce byte-identical output.

## License

MIT — see [LICENSE](LICENSE).
