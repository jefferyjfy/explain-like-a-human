#!/usr/bin/env node
/**
 * Zero-dependency repository validator for explain-like-a-human.
 * Checks:
 *  1. Required files exist
 *  2. SKILL.md YAML frontmatter & core sections
 *  3. SVG XML well-formedness & zero unescaped '&'
 *  4. All relative Markdown / HTML links resolve to existing paths
 *  5. Zero private local paths, tokens, or personal leaks
 *  6. Zero tilde (~) numeric ranges in Markdown prose
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const errors = [];
const checks = [];

function pass(label) {
  checks.push({ ok: true, label });
  console.log(`  [PASS] ${label}`);
}

function fail(label, detail) {
  checks.push({ ok: false, label, detail });
  errors.push(`${label}: ${detail}`);
  console.error(`  [FAIL] ${label} -> ${detail}`);
}

const REQUIRED_FILES = [
  'SKILL.md',
  'prompts/system-prompt.en.md',
  'prompts/system-prompt.zh-CN.md',
  'prompts/system-prompt.ja.md',
  'examples/before-vs-after.md',
  'assets/hero-compare.svg',
  'README.md',
  'README.zh-CN.md',
  'README.ja.md',
  'scripts/validate.mjs',
  'package.json',
  'LICENSE',
  'CONTRIBUTING.md',
  '.gitignore',
  '.github/workflows/ci.yml',
];

function walkFiles(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.git' || entry.name === 'node_modules') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walkFiles(full));
    } else {
      out.push(full);
    }
  }
  return out;
}

function stripFencedCodeBlocks(md) {
  return md.replace(/```[\s\S]*?```/g, '');
}

console.log('Running explain-like-a-human repository validation...\n');

// 1. Required files check
const missingFiles = REQUIRED_FILES.filter((rel) => !fs.existsSync(path.join(ROOT, rel)));
if (missingFiles.length === 0) {
  pass(`All ${REQUIRED_FILES.length} required files present`);
} else {
  fail('Required files check', `Missing: ${missingFiles.join(', ')}`);
}

// 2. SKILL.md YAML frontmatter & required sections
const skillPath = path.join(ROOT, 'SKILL.md');
if (fs.existsSync(skillPath)) {
  const skillText = fs.readFileSync(skillPath, 'utf8');
  const fmMatch = skillText.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!fmMatch) {
    fail('SKILL.md frontmatter', 'Missing YAML frontmatter block delimited by ---');
  } else {
    const fm = fmMatch[1];
    const hasName = /^name:\s*explain-like-a-human\s*$/m.test(fm);
    const hasDesc = /^description:\s*\S+/m.test(fm);
    if (hasName && hasDesc) {
      pass('SKILL.md YAML frontmatter (name: explain-like-a-human + description)');
    } else {
      fail(
        'SKILL.md frontmatter',
        `Expected name: explain-like-a-human (${hasName}) and non-empty description (${hasDesc})`
      );
    }
  }

  const requiredSections = [
    'Trigger Signals',
    'Pre-Answer Question Reframing Checklist',
    '6-Pillar Output Blueprint',
    'Quality Self-Check',
    'Anti-Patterns',
  ];
  const missingSections = requiredSections.filter((s) => !skillText.includes(s));
  if (missingSections.length === 0) {
    pass('SKILL.md required sections present');
  } else {
    fail('SKILL.md sections', `Missing sections: ${missingSections.join(', ')}`);
  }
}

// 3. SVG XML well-formedness & zero unescaped '&'
const svgPath = path.join(ROOT, 'assets/hero-compare.svg');
if (fs.existsSync(svgPath)) {
  const svg = fs.readFileSync(svgPath, 'utf8').trim();
  const svgIssues = [];

  if (!svg.startsWith('<svg') || !svg.endsWith('</svg>')) {
    svgIssues.push('SVG must start with <svg and end with </svg>');
  }
  if (!svg.includes('xmlns="http://www.w3.org/2000/svg"')) {
    svgIssues.push('Missing xmlns="http://www.w3.org/2000/svg"');
  }
  if (!svg.includes('viewBox="0 0 880 430"')) {
    svgIssues.push('Missing viewBox="0 0 880 430"');
  }

  const unescapedAmp = svg.match(/&(?!amp;|lt;|gt;|quot;|apos;|#\d+;|#x[0-9a-fA-F]+;)/g);
  if (unescapedAmp) {
    svgIssues.push(`Found ${unescapedAmp.length} unescaped '&' character(s)`);
  }

  // Strip XML comments & verify balanced tags
  const noComments = svg.replace(/<!--[\s\S]*?-->/g, '');
  const tagRegex = /<\/?([A-Za-z_][\w:.-]*)(?:\s+(?:[^"'<>]|"[^"]*"|'[^']*')*)?>/g;
  const stack = [];
  let lastIndex = 0;
  let match;
  while ((match = tagRegex.exec(noComments)) !== null) {
    const between = noComments.slice(lastIndex, match.index);
    if (between.includes('<') || between.includes('>')) {
      svgIssues.push(`Unescaped angle bracket in text node near offset ${lastIndex}`);
    }
    lastIndex = tagRegex.lastIndex;

    const fullTag = match[0];
    const tagName = match[1];
    const selfClosing = fullTag.endsWith('/>');
    const isClosing = fullTag.startsWith('</');

    if (selfClosing) {
      continue;
    } else if (isClosing) {
      const top = stack.pop();
      if (top !== tagName) {
        svgIssues.push(`Mismatched closing tag </${tagName}> (expected </${top ?? 'NONE'}>)`);
        break;
      }
    } else {
      stack.push(tagName);
    }
  }
  if (stack.length > 0) {
    svgIssues.push(`Unclosed XML tags: ${stack.join(', ')}`);
  }

  if (svgIssues.length === 0) {
    pass('assets/hero-compare.svg XML well-formedness & zero unescaped &');
  } else {
    fail('assets/hero-compare.svg XML', svgIssues.join('; '));
  }
}

// 4. Relative Markdown & HTML link integrity across all .md files
const allFiles = walkFiles(ROOT);
const mdFiles = allFiles.filter((f) => f.endsWith('.md'));
const brokenLinks = [];

for (const mdFile of mdFiles) {
  const relMd = path.relative(ROOT, mdFile);
  const content = stripFencedCodeBlocks(fs.readFileSync(mdFile, 'utf8'));

  // Markdown links & images: [label](target)
  const mdLinkRe = /!?\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
  let m;
  while ((m = mdLinkRe.exec(content)) !== null) {
    const target = m[1];
    if (/^(https?:|mailto:|#)/i.test(target)) continue;
    const cleanTarget = target.split('#')[0].split('?')[0];
    if (!cleanTarget) continue;
    const resolved = path.resolve(path.dirname(mdFile), cleanTarget);
    if (!fs.existsSync(resolved)) {
      brokenLinks.push(`${relMd} -> ${target}`);
    }
  }

  // HTML href="..." and src="..."
  const htmlAttrRe = /(?:href|src)="([^"]+)"/g;
  while ((m = htmlAttrRe.exec(content)) !== null) {
    const target = m[1];
    if (/^(https?:|mailto:|#)/i.test(target)) continue;
    const cleanTarget = target.split('#')[0].split('?')[0];
    if (!cleanTarget) continue;
    const resolved = path.resolve(path.dirname(mdFile), cleanTarget);
    if (!fs.existsSync(resolved)) {
      brokenLinks.push(`${relMd} -> ${target}`);
    }
  }
}

if (brokenLinks.length === 0) {
  pass(`All relative Markdown/HTML links resolve across ${mdFiles.length} Markdown files`);
} else {
  fail('Relative link check', `Broken links: ${brokenLinks.join(', ')}`);
}

// 5. Privacy & secret leak scan across all repo files
const privacyPatterns = [
  { name: 'Windows local user path', re: /[A-Za-z]:\\Users\\/i },
  { name: 'Windows local drive path', re: /\b[D-Z]:\\[^\s"'`]+/i },
  { name: 'OpenAI-style secret token', re: /\bsk-[A-Za-z0-9]{20,}\b/ },
  { name: 'GitHub PAT token', re: /\bghp_[A-Za-z0-9]{20,}\b/ },
  { name: 'Google API key', re: /\bAIza[0-9A-Za-z_-]{20,}\b/ },
  { name: 'Resume/job-search leak', re: /\u6c42\u804c\u7b80\u5386/ },
];

const privacyHits = [];
for (const file of allFiles) {
  const rel = path.relative(ROOT, file).replace(/\\/g, '/');
  // Skip regex definitions inside this validator itself
  if (rel === 'scripts/validate.mjs') continue;
  const text = fs.readFileSync(file, 'utf8');
  for (const { name, re } of privacyPatterns) {
    if (re.test(text)) {
      privacyHits.push(`${rel} matched [${name}]`);
    }
  }
}

if (privacyHits.length === 0) {
  pass(`Zero privacy or secret leaks across ${allFiles.length} repository files`);
} else {
  fail('Privacy scan', privacyHits.join('; '));
}

// 6. Zero tilde (~) numeric ranges in Markdown prose
const tildeRangeHits = [];
for (const mdFile of mdFiles) {
  const rel = path.relative(ROOT, mdFile).replace(/\\/g, '/');
  const prose = stripFencedCodeBlocks(fs.readFileSync(mdFile, 'utf8'));
  const matches = prose.match(/\d+\s*~\s*\d+/g);
  if (matches) {
    tildeRangeHits.push(`${rel} (${matches.join(', ')})`);
  }
}

if (tildeRangeHits.length === 0) {
  pass('Zero tilde (~) numeric ranges in Markdown prose');
} else {
  fail('Typography check', `Found numeric tilde ranges: ${tildeRangeHits.join('; ')}`);
}

// 7. package.json sanity check
const pkgPath = path.join(ROOT, 'package.json');
if (fs.existsSync(pkgPath)) {
  try {
    const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
    if (
      pkg.license === 'MIT' &&
      pkg.author === 'jefferyjfy' &&
      pkg.scripts?.test === 'node scripts/validate.mjs'
    ) {
      pass('package.json metadata & test script valid');
    } else {
      fail('package.json metadata', 'Unexpected license, author, or scripts.test value');
    }
  } catch (err) {
    fail('package.json JSON parse', err.message);
  }
}

console.log('\n--------------------------------------------------');
if (errors.length === 0) {
  console.log(`ALL ${checks.length} CHECKS PASSED (exit 0).`);
  process.exit(0);
} else {
  console.error(`${errors.length} CHECK(S) FAILED (exit 1).`);
  process.exit(1);
}
