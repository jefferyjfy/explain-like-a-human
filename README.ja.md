<div align="center">

# 🧠 explain-like-a-human

**専門用語だらけで短すぎる AI の回答を、直感的・図解付き・公平な比較・動くコードを備えた「人間の言葉の深い解説」へ変える。**

**Claude Code**・**OpenAI Codex CLI**・**Gemini CLI / Antigravity**・**Cursor**・**ChatGPT** に対応したクロスエージェント **Skill & システムプロンプトパック**。

<p>
  <a href="./README.md">English</a> ·
  <a href="./README.zh-CN.md">简体中文</a> ·
  <strong>日本語</strong>
</p>

<p>
  <a href="https://github.com/jefferyjfy/explain-like-a-human/actions/workflows/ci.yml">
    <img src="https://github.com/jefferyjfy/explain-like-a-human/actions/workflows/ci.yml/badge.svg" alt="CI" />
  </a>
  <a href="./LICENSE">
    <img src="https://img.shields.io/badge/License-MIT-3fb950.svg" alt="MIT License" />
  </a>
  <img src="https://img.shields.io/badge/Agents-Claude%20%7C%20Codex%20%7C%20Gemini%20%7C%20Cursor%20%7C%20ChatGPT-58a6ff.svg" alt="Compatible Agents" />
  <img src="https://img.shields.io/badge/Prompts-EN%20%7C%20%E7%AE%80%E4%BD%93%E4%B8%AD%E6%96%87%20%7C%20%E6%97%A5%E6%9C%AC%E8%AA%9E-a371f7.svg" alt="Tri-Lingual Prompts" />
  <a href="./CONTRIBUTING.md">
    <img src="https://img.shields.io/badge/PRs-Welcome-ffa657.svg" alt="PRs Welcome" />
  </a>
</p>

<br />

<img src="./assets/hero-compare.svg" alt="デフォルトの LLM 解説と explain-like-a-human の 6 本柱出力の比較" width="880" />

</div>

---

## 💡 誕生の背景

デフォルトの LLM に技術的な解説を頼むと、たいてい 4 つの不満にぶつかります。**最初から専門用語の壁をぶつけてくる**、**図解がない**、**どちらか一方だけを正解と決めつける**、そして**肝心の中間ステップを省略して疑似コードだけで終わらせる**ことです。

本リポジトリは、実戦で何度も威力を発揮してきた 1 つの「人間の言葉で教える黄金プロンプト」から生まれたクロスエージェント Skill です：

> *「用人类的语言讲得更仔细一点，然后更生动、直接一点，最好能图文并茂，又可视化，好吧，讲得再好一点点。然后对比不同的情况，应该是两个都可以，有不同的用处。然后看一看什么情况用什么，也最好讲一点具体的实例，具体的代码之类的，都讲仔细一点，好吧，长一点。」*
>
> — **日本語訳**：*「人間の言葉でもっと丁寧に、生き生きとストレートに説明してほしい。できれば図解や可視化も入れて、もう少しわかりやすく。それからケースごとの違いも比較してほしい——たぶん両方使えて、それぞれ得意分野が違うはずだから。どんな場面でどれを使うべきかを示して、具体的な実例や実際に動くコードも交えて、省略せずしっかり長めに詳しく教えて。」*

この一見カジュアルな一言の中には、あらゆる最先端モデルの解説品質を劇的に引き上げる **6 つの認知・プロンプト設計の柱** が凝縮されています。

---

## 🧩 なぜ効くのか —— 6 つの認知的アプローチ

| # | 柱（Pillar） | デフォルト LLM の弱点 | `explain-like-a-human` が強制するルール |
| :-: | :--- | :--- | :--- |
| **1** | **直感ファースト（用語の壁を壊す）** | 冒頭から略語だらけの教科書的定義を並べる | まず身近なたとえ話でメンタルモデルを作り、専門用語は初出時に必ず日常語へ翻訳 |
| **2** | **ビジュアル二重符号化（図解）** | 長い文章だけの「文字の壁」になりがち | Mermaid フローチャート／シーケンス図・ASCII 図・比較表で **3 秒で全体像を可視化** |
| **3** | **非二元的な比較（「どちらも有効」）** | 「常に A が正解」と極端に断定してしまう | 「両方とも適材適所」を前提に、仕組み・強み・トレードオフ・失敗パターンを公平に比較 |
| **4** | **実務で使える判断マトリクス** | 読んでも結局どちらを選べばよいか迷う | **A を使う場面／B を使う場面／併用する場面** を設計レビューで即決できる形で明示 |
| **5** | **具体例と「動くコード」による裏付け** | `// ここで処理` のような抽象的な疑似コード | 実務シナリオに根ざした最小依存の **実際に動かせる注釈付きコード** を提示 |
| **6** | **省略禁止の深掘りモード** | トークン節約のために大事な因果を飛ばす | 「なぜ A が B を引き起こすか」「本番の落とし穴」まで丁寧に辿り、最後に 3 要点で復習 |

---

## 🔄 解説生成ワークフロー

```mermaid
flowchart LR
    Q["ユーザーからの質問<br/>（概念 / アーキテクチャ / A vs B 比較）"] --> R["回答前のリフレーミング<br/>つまずきポイント・たとえ話・<br/>最適な図解と動くコードを設計"]
    R --> P1["1. 人間の言葉で<br/>メンタルモデル構築"]
    P1 --> P2["2. 図解による可視化<br/>（Mermaid / ASCII / 比較表）"]
    P2 --> P3["3 & 4. 公平な比較<br/>+ 使い分け判断マトリクス"]
    P3 --> P5["5 & 6. 動くコード解説<br/>+ 因果の深掘り & 3 要点まとめ"]
    P5 --> SC{"6 項目<br/>セルフチェック"}
    SC -- "合格" --> OUT["すぐ理解・実践できる<br/>高品質な技術解説"]
    SC -- "図不足 / 専門用語過多 /<br/>説明の省略あり" --> R
```

---

## 👀 ビフォー／アフター実例

**「WebSocket vs. SSE (Server-Sent Events)」** を使った完全な比較ショーケースを **[`examples/before-vs-after.md`](./examples/before-vs-after.md)** でご覧いただけます：

- **Before（従来）**：10 秒で忘れてしまう無機質な 5 行の要約。
- **After（適用後）**：FM ラジオ vs 双方向通話の直感モデル → Mermaid シーケンス図 → 7 軸の公平比較表 →「SSE / WebSocket / ハイブリッド」判断マトリクス → 依存ゼロで動く Node.js SSE サーバーとハートビート付き WebSocket サーバー → Nginx バッファリングや HTTP/1.1 の 6 接続制限まで踏み込んだ解説。

---

## ⚡ 1 分で導入

### Claude Code

```bash
mkdir -p ~/.claude/skills/explain-like-a-human
curl -fsSL https://raw.githubusercontent.com/jefferyjfy/explain-like-a-human/main/SKILL.md \
  -o ~/.claude/skills/explain-like-a-human/SKILL.md
```

### OpenAI Codex CLI

```bash
mkdir -p ~/.codex/skills/explain-like-a-human
curl -fsSL https://raw.githubusercontent.com/jefferyjfy/explain-like-a-human/main/SKILL.md \
  -o ~/.codex/skills/explain-like-a-human/SKILL.md
```

### Gemini CLI / Antigravity

```bash
mkdir -p ~/.gemini/skills/explain-like-a-human
curl -fsSL https://raw.githubusercontent.com/jefferyjfy/explain-like-a-human/main/SKILL.md \
  -o ~/.gemini/skills/explain-like-a-human/SKILL.md
```

### Cursor（プロジェクト／グローバルルール）

```bash
mkdir -p .cursor/rules
curl -fsSL https://raw.githubusercontent.com/jefferyjfy/explain-like-a-human/main/SKILL.md \
  -o .cursor/rules/explain-like-a-human.mdc
```

### ChatGPT / Claude Web / Gemini Gems（コピペ用システムプロンプト）

お好みの言語のプロンプトを **カスタム指示（Custom Instructions）** や **プロジェクト指示** に貼り付けるだけで使えます：

- 🇯🇵 **日本語**：[`prompts/system-prompt.ja.md`](./prompts/system-prompt.ja.md)
- 🇺🇸 **English**：[`prompts/system-prompt.en.md`](./prompts/system-prompt.en.md)
- 🇨🇳 **简体中文**：[`prompts/system-prompt.zh-CN.md`](./prompts/system-prompt.zh-CN.md)

---

## 📁 リポジトリ構成

```text
explain-like-a-human/
├── SKILL.md                        # クロスエージェント Skill 定義（YAML frontmatter + 6 本柱設計）
├── prompts/
│   ├── system-prompt.en.md         # 英語システムプロンプト
│   ├── system-prompt.zh-CN.md      # 簡体字中国語システムプロンプト
│   └── system-prompt.ja.md         # 日本語システムプロンプト
├── examples/
│   └── before-vs-after.md          # ビフォー／アフター実例：WebSocket vs. SSE
├── assets/
│   └── hero-compare.svg            # ダークモード対応 GitHub ヒーロー比較 SVG
├── scripts/
│   └── validate.mjs                # 依存ゼロの Node.js 検証スクリプト
├── README.md                       # 英語 README
├── README.zh-CN.md                 # 簡体字中国語 README
├── README.ja.md                    # 日本語 README
├── CONTRIBUTING.md                 # コントリビューションガイド
└── LICENSE                         # MIT ライセンス
```

ローカル検証（Node 20+）：

```bash
npm test
```

---

## 🌐 エコシステム

[`@jefferyjfy`](https://github.com/jefferyjfy) による実践的な AI エージェント開発ツール群：

- **[`jefferyjfy/invariant-guard`](https://github.com/jefferyjfy/invariant-guard)** — ユーザーが合意した要件を機械検証可能な不変条件としてロックし、エージェントによる意図しない仕様退行を防止。
- **[`jefferyjfy/codex-guard-mcp`](https://github.com/jefferyjfy/codex-guard-mcp)** — サブスクリプション専用 MCP ブリッジ＆サーキットブレーカーで、意図しない API 課金ゼロの安全な Codex 連携を実現。

---

## ⭐ Star History

<div align="center">

<a href="https://star-history.com/#jefferyjfy/explain-like-a-human&Date">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=jefferyjfy/explain-like-a-human&type=Date&theme=dark" />
    <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=jefferyjfy/explain-like-a-human&type=Date" />
    <img alt="Star History Chart" src="https://api.star-history.com/svg?repos=jefferyjfy/explain-like-a-human&type=Date" width="680" />
  </picture>
</a>

</div>

---

## 📄 ライセンス

[MIT License](./LICENSE) の下で公開されています © 2026 [jefferyjfy](https://github.com/jefferyjfy).
