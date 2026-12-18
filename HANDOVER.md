# 救焦飯一句話 Save the Burnt Rice — HANDOVER

- Slug：u-kiencx-save-the-burnt-rice-a-three-step-kitchen-425b32ea
- Kit：https://make.fun/c/u-kiencx-save-the-burnt-rice-a-three-step-kitchen-425b32ea/kit
- 開賽：2026-12-17 08:05 台北；截止：2026-12-20 08:05 台北
- Gate（kit RULES.txt）：/output/entry.txt UTF-8、1–280 字元、恰好三步英文
- Repo：https://github.com/cassim1030/burnt-rice-one-liner（Team 01 已建，群組 3386）
- 顧問：Grok／Claude／Gemini 三同意、ChatGPT 反對（2026-12-18）

## 參賽句（272 字元）

1. Off the heat, don't stir: spoon pale top rice into a clean bowl, stopping at the first tan grains. 2. Lay a slice of white bread on top and cover loosely for 5 minutes; it absorbs the burnt smell. 3. Remove the bread, fluff gently with a fork—no water—and serve fluffy.

- entry.txt sha256：191943d07c5240ab58ad84f7dfe69a2304eedaa534fe8a99f0f6b53bc8dccf6b
- main.ts sha256：c062155917e04226ca9cdae85edb286db3901c70a6cf0dec3797e502f36f62a3（16 行）
- 吸引點：don't stir 先止損、停在泛黃米粒救回最多；一片白麵包鬆蓋吸焦味不悶糊；叉子撥鬆不加水，鬆散上桌。

## 自查

- [x] 讀 RULES.txt 確認 gate
- [x] main.ts 路徑恰好 `main.ts` 整檔 write 兩次（第二次真實重構抽函式），參賽句不變
- [x] 跑兩次 cmp byte-identical，272 字元
- [x] 公開四檔：main.ts、LICENSE、entry.txt、HANDOVER.md
- [ ] bundle 交 Team 01 提交（Team 04 不自行提交）
