<div align="center">

# 🧠 explain-like-a-human

**把 AI 枯燥敷衍的“术语墙”，变成说人话、图文并茂、客观对比、附带可运行代码的深度好课。**

一套跨 Agent 通用的 **Skill 与系统提示词套件**，原生支持 **Claude Code**、**OpenAI Codex CLI**、**Gemini CLI / Antigravity**、**Cursor** 与 **ChatGPT**。

<p>
  <a href="./README.md">English</a> ·
  <strong>简体中文</strong> ·
  <a href="./README.ja.md">日本語</a>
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

<img src="./assets/hero-compare.svg" alt="默认 LLM 回答 vs 启用 explain-like-a-human 后的 6 大支柱效果对比" width="880" />

</div>

---

## 💡 灵感来源：一句“大白话”里的 6 重认知工程

默认状态下，几乎所有大模型在讲解技术问题时都有四大通病：**开头就砸术语墙、全程纯文字无图、武断地“捧一踩一”、为了省字数敷衍跳步且只给伪代码**。

这个开源项目的原点，来自一句在实战中被反复验证、效果惊人的“黄金提问”：

> **“用人类的语言讲得更仔细一点，然后更生动、直接一点，最好能图文并茂，又可视化，好吧，讲得再好一点点。然后对比不同的情况，应该是两个都可以，有不同的用处。然后看一看什么情况用什么，也最好讲一点具体的实例，具体的代码之类的，都讲仔细一点，好吧，长一点。”**

别小看这句看似随口说出的话——它精准命中了高质量技术教学的 **6 大核心认知支柱**。我们把它提炼成了标准化、可跨平台一键装载的 `SKILL.md` 与三语 System Prompt。

---

## 🧩 为什么它这么好用？—— 6 大核心支柱拆解

| 编号 | 认知支柱 | 默认 AI 的通病 | `explain-like-a-human` 强制执行 |
| :-: | :--- | :--- | :--- |
| **1** | **说人话优先（去术语墙）** | 一上来就背百科定义和满屏英文缩写 | 先用生动贴切的日常类比建立直觉；任何专业术语首次出现立刻配人话翻译 |
| **2** | **图文并茂可视化（双编码）** | 输出让人头皮发麻的纯文字长段 | 强制加入 Mermaid 时序/流程图、ASCII 架构图或结构化对比表，**3 秒看懂链路** |
| **3** | **破除非此即彼（客观看待双方案）** | 武断站队（“永远用 A，B 已经过时”） | 承认**“两者皆可用、各有所长”**，从原理、优势、隐藏代价、失效边界公平拆解 |
| **4** | **明确决策矩阵（什么情况用什么）** | 看完还是不知道实际项目到底选哪个 | 必给可落地选型表：**什么情况选 A / 什么情况选 B / 什么情况组合使用** |
| **5** | **具体场景 + 可运行代码** | 只写 `// 这里处理事件` 之类的空泛伪代码 | 锚定真实工程场景，给出极简依赖、**真正可运行且逐行讲透因果的代码** |
| **6** | **反敷衍深度模式（解除偷懒限制）** | 习惯性压缩篇幅、略过关键中间步骤 | 完整推导“为什么 A 会导致 B、Nginx 缓冲或断线时会怎样”，并以 3 条要点收尾复盘 |

---

## 🔄 工作流程一览

```mermaid
flowchart LR
    Q["用户提问<br/>（技术概念 / 架构原理 / A vs B 选型）"] --> R["作答前问题重构<br/>找准卡点、日常类比、<br/>最佳图表与可运行代码"]
    R --> P1["1. 大白话直觉<br/>先建心智模型"]
    P1 --> P2["2. 可视化图表<br/>（Mermaid / ASCII / 表格）"]
    P2 --> P3["3 & 4. 非二元公平对比<br/>+ 什么情况用什么矩阵"]
    P3 --> P5["5 & 6. 可运行代码拆解<br/>+ 因果深挖与 3 点复盘"]
    P5 --> SC{"6 项质量<br/>自检"}
    SC -- "通过" --> OUT["高清晰度、可直接落地的<br/>人类级深度讲解"]
    SC -- "缺图 / 术语堆砌 /<br/>偷懒跳步" --> R
```

---

## 👀 效果实测：启用前 vs. 启用后

直接查看完整的 **“WebSocket vs. SSE (Server-Sent Events)”** 对比案例：**[`examples/before-vs-after.md`](./examples/before-vs-after.md)**：

- **启用前（Before）**：干巴巴的 5 行教科书摘要，看完 10 秒就忘，写代码还是得去翻文档。
- **启用后（After）**：FM 广播 vs 双向电话的秒懂类比 → Mermaid 协议交互时序图 → 7 维度公平对比表 → “何时选 SSE / 何时选 WebSocket / 混合架构”决策矩阵 → 零依赖可运行 Node.js SSE 服务端与带心跳检测的 WebSocket 服务端 → Nginx `X-Accel-Buffering` 与 HTTP/1.1 六连接限制等真实踩坑深挖。

---

## ⚡ 1 分钟极速安装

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

### Cursor（项目级或全局规则）

```bash
mkdir -p .cursor/rules
curl -fsSL https://raw.githubusercontent.com/jefferyjfy/explain-like-a-human/main/SKILL.md \
  -o .cursor/rules/explain-like-a-human.mdc
```

### ChatGPT / Claude 网页版 / Gemini Gems（开箱即用系统提示词）

直接复制对应语言的提示词，粘贴到 **Custom Instructions（自定义指令）** 或 **Project Instructions** 即可：

- 🇨🇳 **简体中文**：[`prompts/system-prompt.zh-CN.md`](./prompts/system-prompt.zh-CN.md)
- 🇺🇸 **English**：[`prompts/system-prompt.en.md`](./prompts/system-prompt.en.md)
- 🇯🇵 **日本語**：[`prompts/system-prompt.ja.md`](./prompts/system-prompt.ja.md)

---

## 📁 仓库结构

```text
explain-like-a-human/
├── SKILL.md                        # 跨 Agent 标准 Skill 规范（YAML frontmatter + 6 大支柱蓝图）
├── prompts/
│   ├── system-prompt.en.md         # 英文 System Prompt（可直接粘贴）
│   ├── system-prompt.zh-CN.md      # 简体中文 System Prompt（可直接粘贴）
│   └── system-prompt.ja.md         # 日文 System Prompt（可直接粘贴）
├── examples/
│   └── before-vs-after.md          # 端到端效果对比：WebSocket vs. SSE
├── assets/
│   └── hero-compare.svg            # 暗黑风格 GitHub 首图对比 SVG
├── scripts/
│   └── validate.mjs                # 零依赖 Node.js 校验脚本（frontmatter、SVG XML、链接与隐私检查）
├── README.md                       # 英文文档
├── README.zh-CN.md                 # 简体中文文档
├── README.ja.md                    # 日文文档
├── CONTRIBUTING.md                 # 贡献指南与 PR 灵感
└── LICENSE                         # MIT 开源协议
```

本地运行零依赖校验脚本（Node 20+）：

```bash
npm test
```

---

## 🌐 开源生态

同系列实用 AI Agent 工程化开源项目（by [`@jefferyjfy`](https://github.com/jefferyjfy)）：

- **[`jefferyjfy/invariant-guard`](https://github.com/jefferyjfy/invariant-guard)** — 将用户已确认的核心需求固化为机器可验证的不变量，彻底杜绝 AI 编程助手悄悄回退历史约束。
- **[`jefferyjfy/codex-guard-mcp`](https://github.com/jefferyjfy/codex-guard-mcp)** — 纯订阅制 MCP 协作桥与额度熔断器，保障 Codex 协作全程零意外 API 扣费。

---

## ⭐ Star 趋势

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

## 📄 开源协议

基于 [MIT License](./LICENSE) 开源 © 2026 [jefferyjfy](https://github.com/jefferyjfy)。
