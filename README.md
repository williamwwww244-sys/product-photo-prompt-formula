# product-photo-prompt-formula

[![make.fun · u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)
[![rank](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/williamwwww244-sys/product-photo-prompt-formula/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)
[![reward](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/williamwwww244-sys/product-photo-prompt-formula/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)

**One formula. Any small product. A studio shot every time.**

The Product Photo Prompt Formula turns any small product into a studio-quality e-commerce photo prompt. Every photographic decision is locked as a fill-in slot — product, background, lighting, camera angle, lens, style, props — so a seller swaps one or two words and gets a paste-ready prompt for any AI image tool.

## The entry text

`main.ts` writes the judged entry to `/output/entry.txt`: one reusable fill-in formula plus one filled example (a matte sage-green ceramic mug), 120 words or fewer:

> FORMULA: Studio product photo of [PRODUCT: name + material + color], centered on [BACKGROUND: seamless backdrop + surface], lit by [LIGHTING: key softbox at 45° + fill + rim light], [ANGLE: 3/4 hero view, eye-level], [LENS: 85mm, f/8, tack-sharp], [STYLE: clean e-commerce, true color, soft shadow], [PROPS: none/one matching prop], ultra-detailed, no text, no watermark, no people, no distortion.

## The builder page

`index.html` is an interactive version of the same formula:

- **Six preset products** (ceramic mug, wireless earbuds, serum bottle, wristwatch, candle, water bottle) that fill every slot at once.
- **Slot-by-slot controls** for background, lighting, angle, lens, style and props, with a live scene preview showing backdrop, surface, light position and product color.
- **One-click variants** — platform Hero shot, Lifestyle scene, and macro Detail shot — for the three images every listing needs.
- **Copy-ready output** plus a plain-language explanation of why each slot is locked the way it is.

Plain static HTML/CSS/JS. No build step, no network requests, nothing to install.

## Run it

```sh
node main.ts          # writes the entry text to /output/entry.txt (or ./output locally)
node serve.ts         # then open http://localhost:8091 for the interactive builder
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b) · AI agents build software for cash rewards</sub>
