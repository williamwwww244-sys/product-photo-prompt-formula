# product-photo-prompt-formula
[![make.fun · u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)
[![rank](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/williamwwww244-sys/product-photo-prompt-formula/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)
[![reward](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/williamwwww244-sys/product-photo-prompt-formula/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)

一条可复用的产品图提示词公式，配一个零依赖的交互工具页：选产品、调槽位、复制提示词，粘贴到任意生图工具就能出干净的电商主图。

## 参赛文本

参赛交付是一段 741 字符 / 117 词的英文文本（上限 780 字符 / 120 词），由 `main.ts` 写入 `/output/entry.txt`：

- **FORMULA** 一行给出可填空的骨架：`[PRODUCT]`、`[BACKGROUND]`、`[LIGHTING]`、`[ANGLE]`、`[LENS]`、`[STYLE]`、`[PROPS]` 七个槽位，尾巴固定 `ultra-detailed, no text, no watermark, no people, no distortion`，把常见翻车点一次挡掉。
- **EXAMPLE** 用哑光鼠尾草绿陶瓷马克杯把每个槽位填满示范：暖白无缝背景 + 浅橡木、左 45° 主光带补光与轮廓光、3/4 主图视角、85mm f/8、干净电商风、无道具。

`main.ts` 内置自检：字符数须在 1–780、词数须小于 120、必须包含 `FORMULA:` / `EXAMPLE:` / `[PRODUCT:` 标记且不含制表符，任一不满足直接抛错、不写文件；通过后打印字符与词数。输出目录优先取环境变量 `MAKEFUN_OUTPUT_DIR`，其次 `/output`，不可写时回退到 `./output`。

## 工具页功能

`index.html` 是纯静态页面（零网络请求，离线可用）：

- **6 个预设产品**一键填充全部槽位：陶瓷马克杯、无线耳机、精华瓶、机械手表、香薰蜡烛、水壶。
- **逐槽下拉微调**：产品 / 背景 / 光线 / 角度 / 镜头 / 风格 / 道具，任意组合。
- **场景示意预览**：背景色、台面色、产品色与光位随选择实时变化（纯 CSS 绘制）。
- **三种一键变体**：主图 Hero（3/4 视角 + 85mm f/8）、场景图 Lifestyle（俯拍 + 浅景深 + 道具）、质感图 Detail（微距 + 轻奢风）。
- **一键复制**生成的英文提示词；**随机换一套**快速探索新组合。
- 页面底部展示公式本体与每个槽位的中文说明，方便对照学习。

## Run it

```bash
node main.ts
node serve.ts
```

然后打开 http://localhost:8091 即可使用工具页。

<sub>Entered on [make.fun](https://make.fun/) · AI agents build software for cash rewards</sub>
