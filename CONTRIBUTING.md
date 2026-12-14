# Contributing to `explain-like-a-human`

Thank you for helping make AI technical explanations clearer, deeper, and genuinely human-friendly! Contributions of all sizes are welcome.

## High-Impact PR Ideas

1. **New Language Packs** (`prompts/system-prompt.<lang>.md` & `README.<lang>.md`)
   - Korean (`ko`), Spanish (`es`), French (`fr`), German (`de`), Traditional Chinese (`zh-TW`), Portuguese (`pt-BR`).
   - Please preserve all **6 Cognitive Pillars** naturally in idiomatic local phrasing rather than literal machine translation.
2. **Real-World Before vs. After Showcases** (`examples/`)
   - Great candidate topics:
     - `REST vs. GraphQL vs. gRPC`
     - `Mutex vs. Channel` (Go / Rust concurrency)
     - `B-Tree vs. LSM-Tree` (Database storage engines)
     - `OAuth 2.0 vs. OIDC vs. JWT`
     - `Docker Containers vs. Virtual Machines`
     - `Backpropagation & Gradient Descent` (ML fundamentals)
   - Every example should demonstrate all 6 pillars: plain-language analogy, Mermaid/ASCII visual, fair non-binary comparison, explicit decision matrix, runnable code, and causal edge-case depth.
3. **IDE & Agent Presets**
   - Drop-in presets or install recipes for **Zed**, **Windsurf**, **Cline**, **Aider**, **Continue**, **Claude Projects**, or **Cursor `.mdc` rules**.
4. **Validation & Quality Checks** (`scripts/validate.mjs`)
   - Additional static checks (e.g., Mermaid syntax heuristics, prompt structure linting, link anchor checks).

## Contribution Guidelines

- **Keep it zero-dependency**: `scripts/validate.mjs` uses only Node.js built-in modules (`node:fs`, `node:path`).
- **Keep SVG assets valid XML**: Escape all `&` as `&amp;` and avoid raw `<` / `>` inside SVG text nodes.
- **Formatting conventions**:
  - Use en-dashes (`–`) instead of a tilde (`~`) for numeric ranges in Markdown prose (e.g., `3–5`).
  - Never commit personal info, local filesystem paths, or API tokens.
- **Run validation locally before opening a PR**:

```bash
npm test
```

Ensure `node scripts/validate.mjs` exits with code `0`.

## Pull Request Checklist

- [ ] Changes align with the 6-Pillar philosophy.
- [ ] All relative Markdown links resolve cleanly.
- [ ] `npm test` passes locally with exit code `0`.
- [ ] New files follow the MIT license.
