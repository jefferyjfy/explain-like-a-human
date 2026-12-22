<div align="center">

# 🧠 explain-like-a-human

**Make AI stop dumping dense jargon — get plain explanations, diagrams, fair trade-offs, and runnable code instead.**

A drop-in skill and prompt pack for **Claude Code**, **Codex**, **Gemini**, **Cursor**, and **ChatGPT**.

<p>
  <strong>English</strong> ·
  <a href="./README.zh-CN.md">简体中文</a> ·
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

<img src="./assets/hero-compare.svg" alt="Before vs. After comparison showing Default LLM Explanation vs. explain-like-a-human 6-Pillar Output" width="880" />

</div>

---

## 💡 Why this exists

Ask an AI how something works and you usually get the same frustrating reply: a wall of buzzwords, zero diagrams, a lazy "just use X" hot take, and half-finished `// implement here` pseudocode. You don't need a smarter model to fix that — you just need to stop it from taking shortcuts.

This project grew out of one casual prompt that unexpectedly worked better than anything else:

> *"用人类的语言讲得更仔细一点，然后更生动、直接一点，最好能图文并茂，又可视化，好吧，讲得再好一点点。然后对比不同的情况，应该是两个都可以，有不同的用处。然后看一看什么情况用什么，也最好讲一点具体的实例，具体的代码之类的，都讲仔细一点，好吧，长一点。"*
>
> — **Rough English translation**: *"Explain it much more carefully in plain human language — vivid, direct, and visual with diagrams. Compare the different cases fairly because both options work for different jobs. Show exactly when to use which, ground it in real examples and actual code, and don't cut it short — go deep."*

Hidden inside that casual sentence are **6 high-leverage cognitive & prompting pillars** that dramatically raise explanation quality across every frontier model.

---

## 🧩 Why This Works — The 6-Pillar Anatomy

| # | Pillar | What Default LLMs Do Wrong | What `explain-like-a-human` Enforces |
| :-: | :--- | :--- | :--- |
| **1** | **Human-First Intuition** | Open with dense Wikipedia/RFC definitions full of acronyms | Lead with a vivid everyday mental model first; translate every technical term immediately into plain human speech |
| **2** | **Visual Dual-Coding** | Output unbroken walls of prose | Render Mermaid flowcharts/sequence diagrams, crisp ASCII maps, or structured tables so the mechanism clicks in **3 seconds** |
| **3** | **Non-Binary Option Framing** | Dogmatically crown one "winner" (*"Always use X"*) | Acknowledge *"both work, different sweet spots"* and compare mechanism, strengths, tradeoffs, and failure modes fairly |
| **4** | **Explicit Decision Matrix** | Leave readers wondering *"Okay, so which one do I pick?"* | Deliver a concrete **"Use A when… / Use B when… / Combine both when…"** guide ready for real design reviews |
| **5** | **Concrete Grounding & Runnable Code** | Write toy pseudocode like `// handle events here` | Ground concepts in real production scenarios with clean, dependency-minimal, **runnable annotated code** |
| **6** | **Anti-Brevity Depth Mode** | Throttle verbosity and skip crucial middle steps | Trace step-by-step causality (*"why A causes B, and what breaks behind Nginx or on mobile networks"*) plus a 3-bullet recap |

---

## 🔄 How the Skill Works

```mermaid
flowchart LR
    Q["User Question<br/>(Concept / Architecture / A vs B)"] --> R["Pre-Answer Reframing<br/>Identify mental block, analogy,<br/>best visual & runnable snippet"]
    R --> P1["1. Plain-Human<br/>Mental Model"]
    P1 --> P2["2. Visual Diagram<br/>(Mermaid / ASCII / Table)"]
    P2 --> P3["3 & 4. Non-Binary Compare<br/>+ When-to-Use Matrix"]
    P3 --> P5["5 & 6. Runnable Code<br/>+ Causal Depth & Recap"]
    P5 --> SC{"6-Point<br/>Self-Check"}
    SC -- "Pass" --> OUT["High-Clarity<br/>Human Explanation"]
    SC -- "Missing visual /<br/>jargon / shortcuts" --> R
```

---

## 👀 See the Difference: Before vs. After

Don't take our word for it — read the full side-by-side comparison on **"WebSocket vs. SSE (Server-Sent Events)"** in **[`examples/before-vs-after.md`](./examples/before-vs-after.md)**:

- **Before**: A typical 5-line textbook blurb you forget in 10 seconds.
- **After**: FM radio vs. phone call mental model → Mermaid wire-level sequence diagram → 7-dimension tradeoff table → *"Use SSE / Use WebSocket / Hybrid"* matrix → runnable zero-dependency Node.js SSE server & WebSocket heartbeat server → Nginx buffering & HTTP/1.1 6-connection edge-case deep dive.

For a version-control example, see [Git merge vs. rebase](./examples/git-merge-vs-rebase.md). The demo compares two histories that end with exactly the same files.

---

## ⚡ 1-Minute Installation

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

### Cursor (Project or Global Rule)

```bash
mkdir -p .cursor/rules
curl -fsSL https://raw.githubusercontent.com/jefferyjfy/explain-like-a-human/main/SKILL.md \
  -o .cursor/rules/explain-like-a-human.mdc
```

### ChatGPT / Claude Web / Gemini Gems (Ready-to-Paste System Prompts)

Copy and paste the prompt in your preferred language directly into **Custom Instructions** or **Project Instructions**:

- 🇺🇸 **English**: [`prompts/system-prompt.en.md`](./prompts/system-prompt.en.md)
- 🇨🇳 **简体中文**: [`prompts/system-prompt.zh-CN.md`](./prompts/system-prompt.zh-CN.md)
- 🇯🇵 **日本語**: [`prompts/system-prompt.ja.md`](./prompts/system-prompt.ja.md)

---

## 📁 Repository Structure

```text
explain-like-a-human/
├── SKILL.md                        # Cross-agent Skill spec (YAML frontmatter + 6-Pillar blueprint)
├── prompts/
│   ├── system-prompt.en.md         # Ready-to-paste English System Prompt
│   ├── system-prompt.zh-CN.md      # Ready-to-paste Simplified Chinese System Prompt
│   └── system-prompt.ja.md         # Ready-to-paste Japanese System Prompt
├── examples/
│   ├── before-vs-after.md          # Side-by-side showcase: WebSocket vs. SSE
│   └── git-merge-vs-rebase.md      # Side-by-side showcase: Git merge vs. rebase
├── assets/
│   └── hero-compare.svg            # Dark-mode GitHub hero comparison visual
├── scripts/
│   └── validate.mjs                # Zero-dependency repo validator (frontmatter, SVG XML, links)
├── README.md                       # English README
├── README.zh-CN.md                 # Simplified Chinese README
├── README.ja.md                    # Japanese README
├── CONTRIBUTING.md                 # Contribution ideas & guidelines
└── LICENSE                         # MIT License
```

Run the built-in validator locally (Node 20+):

```bash
npm test
```

---

## 🌐 Ecosystem

Part of a growing open-source suite of practical AI-agent engineering tools by [`@jefferyjfy`](https://github.com/jefferyjfy):

- **[`jefferyjfy/invariant-guard`](https://github.com/jefferyjfy/invariant-guard)** — Lock user-confirmed requirements as machine-verifiable invariants so coding agents never silently regress prior decisions.
- **[`jefferyjfy/codex-guard-mcp`](https://github.com/jefferyjfy/codex-guard-mcp)** — Subscription-only MCP bridge & circuit-breaker guard for safe, zero-accidental-API-billing Codex collaboration.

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

## 📄 License

Released under the [MIT License](./LICENSE) © 2026 [jefferyjfy](https://github.com/jefferyjfy).
