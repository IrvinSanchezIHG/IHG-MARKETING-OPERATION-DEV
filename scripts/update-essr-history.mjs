#!/usr/bin/env node
/**
 * update-essr-history.mjs
 *
 * Pre-commit script: keeps "ESSR Report - History.md" up to date from the
 * STAGED versions of "ESSR Report - Today.md" and "ESSR Report - Teams.md".
 *
 * What goes INTO History: only the date heading and the report data, exactly like the
 * existing entries. No titles, no markers, no comments:
 *
 *   ### 12/9/2026
 *
 *   (Today.md content, as-is)
 *
 *   ### 12/9/2026
 *
 *   (Teams.md content, as-is)
 *
 * Bookkeeping (version, fingerprint, exact text written) lives in a SEPARATE file next to History:
 *   .essr-history-state.json   <- committed together with History by the hook
 *
 * Rules
 *  - Runs only when Today and/or Teams are staged. Otherwise it does nothing.
 *  - The date comes from the first line of each report (not the PC clock).
 *  - Same content committed again -> skipped (no duplicates).
 *  - Same date, changed content   -> that block is REPLACED; heading gets " (v2)", " (v3)"... (SHOW_VERSION)
 *  - Entries written by hand are never modified.
 *  - Any problem stops the commit (exit 1) so History never ends up inconsistent.
 *
 * Manual test (writes nothing):  node scripts/update-essr-history.mjs --dry-run
 */

import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// ───────────────────────────── Configuration ─────────────────────────────

const HISTORY_NAME = 'ESSR Report - History.md'; // must live in the same folder as the reports
const STATE_NAME = '.essr-history-state.json'; // bookkeeping file, same folder

const SOURCES = {
  today: { name: 'ESSR Report - Today.md', file: null }, // long report  -> first block of the date
  teams: { name: 'ESSR Report - Teams.md', file: null }, // short report -> second block of the date
};
const KINDS = ['today', 'teams'];

const DATE_HEADING = '###'; // heading level of the date line (your History uses ###)
const SHOW_VERSION = true; // true: "### 12/9/2026 (v2)" from the 2nd update of a day; false: always plain date
const KEEP_DATES_IN_STATE = 14; // how many recent dates the state file remembers

const DRY_RUN = process.argv.includes('--dry-run');

// ───────────────────────────── Helpers ─────────────────────────────

const LOG = '[ESSR History]';

function fail(message) {
  console.error(`\n${LOG} ERROR: ${message}\n${LOG} Commit stopped. History was not modified.\n`);
  process.exit(1);
}

function git(args, cwd) {
  return execFileSync('git', args, { cwd, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
}

const normalize = (text) => text.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
const sha = (text) => createHash('sha256').update(text).digest('hex').slice(0, 12);
const dateKey = (m, d, y) => `${Number(m)}/${Number(d)}/${y}`; // 12/09/2026 and 12/9/2026 are the same date

/** First non-empty line must start with the report date, e.g. **12/9/2026____ */
function extractDate(text, label) {
  const lines = text.split('\n');
  const idx = lines.findIndex((l) => l.trim() !== '');
  if (idx === -1) fail(`${label} is empty.`);

  const m = lines[idx].match(/^\s*[*_#\s]*(\d{1,2})\/(\d{1,2})\/(\d{4})/);
  if (!m) fail(`${label}: the first line must start with the report date (MM/DD/YYYY). Found: "${lines[idx].trim().slice(0, 60)}"`);

  const probe = new Date(Date.UTC(Number(m[3]), Number(m[1]) - 1, Number(m[2])));
  if (probe.getUTCMonth() !== Number(m[1]) - 1 || probe.getUTCDate() !== Number(m[2])) {
    fail(`${label}: "${m[1]}/${m[2]}/${m[3]}" is not a valid date.`);
  }

  return {
    key: dateKey(m[1], m[2], m[3]),
    body: lines.slice(idx + 1).join('\n').replace(/^\n+/, '').replace(/\s+$/, ''),
  };
}

/** The exact text written to History for one report: date heading + data. Nothing else. */
function renderBlock(key, version, body) {
  const label = SHOW_VERSION && version > 1 ? ` (v${version})` : '';
  return `${DATE_HEADING} ${key}${label}\n\n${body}`;
}

/** True if a hand-written heading for this date exists (blocks written by this script are ignored). */
function hasManualHeading(history, state, key) {
  let unmanaged = history;
  for (const kinds of Object.values(state)) {
    for (const entry of Object.values(kinds)) {
      if (entry?.text) unmanaged = unmanaged.split(entry.text).join('');
    }
  }
  for (const m of unmanaged.matchAll(/^#{1,6}[ \t]+(\d{1,2})\/(\d{1,2})\/(\d{4})(?:[ \t]*\(v\d+\))?[ \t]*$/gm)) {
    if (dateKey(m[1], m[2], m[3]) === key) return true;
  }
  return false;
}

// Formats written by EARLIER versions of this script. They are converted/cleaned automatically.
const V1_RE = /<!-- essr:date-begin (\d{1,2}\/\d{1,2}\/\d{4}) -->\n[\s\S]*?\n<!-- essr:date-end \1 -->\n?/g; // had "#### ESSR ..." titles
const V2_RE = /<!-- essr:begin kind=(today|teams) date=(\d{1,2}\/\d{1,2}\/\d{4}) version=(\d+) sha=([0-9a-f]+) -->\n([\s\S]*?)\n<!-- essr:end kind=\1 date=\2 -->/g; // had hidden comments

// ───────────────────────────── Main ─────────────────────────────

let root;
try {
  root = git(['rev-parse', '--show-toplevel'], process.cwd()).trim();
} catch {
  fail('This folder is not inside a Git repository.');
}

const staged = new Set(
  git(['diff', '--cached', '--name-only', '--diff-filter=ACMR', '-z'], root).split('\0').filter(Boolean),
);

const baseName = (p) => p.split('/').pop().toLowerCase();
for (const kind of KINDS) {
  SOURCES[kind].file = [...staged].find((p) => baseName(p) === SOURCES[kind].name.toLowerCase()) ?? null;
}

const changedKinds = KINDS.filter((kind) => SOURCES[kind].file);
if (changedKinds.length === 0) {
  const related = git(['status', '--short'], root).split('\n').filter((l) => /ESSR Report/i.test(l));
  if (DRY_RUN || related.length > 0) {
    console.log(`${LOG} Nothing to do: neither "${SOURCES.today.name}" nor "${SOURCES.teams.name}" is staged with changes.`);
    console.log(`${LOG} Repository root: ${root}`);
    console.log(`${LOG} Current status of ESSR files:${related.length ? '\n  ' + related.join('\n  ') : ' (none changed)'}`);
    console.log(`${LOG} Tip: stage them with git add. Files identical to the last commit cannot be staged.`);
  }
  process.exit(0); // nothing relevant in this commit
}

const dir = SOURCES[changedKinds[0]].file.split('/').slice(0, -1);
const HISTORY_FILE = [...dir, HISTORY_NAME].join('/');
const STATE_FILE = [...dir, STATE_NAME].join('/');

let historyRaw;
try {
  historyRaw = readFileSync(join(root, HISTORY_FILE), 'utf8');
} catch {
  fail(`History file not found: ${HISTORY_FILE}`);
}

let state = {};
let stateRaw = null;
try {
  stateRaw = readFileSync(join(root, STATE_FILE), 'utf8');
  state = JSON.parse(stateRaw);
} catch (error) {
  if (stateRaw !== null) fail(`${STATE_FILE} is not valid JSON (${error.message}). Restore it from Git.`);
}

const hasBom = historyRaw.charCodeAt(0) === 0xfeff;
const eol = historyRaw.includes('\r\n') ? '\r\n' : '\n';
const original = normalize(historyRaw);
let history = original;
const summary = [];

// Read the staged (= committed) content of every changed report first.
const incoming = changedKinds.map((kind) => {
  const { file } = SOURCES[kind];
  const { key, body } = extractDate(normalize(git(['show', `:${file}`], root)), file);
  if (!body) fail(`${file}: the report has a date but no content.`);
  return { kind, file, key, body, hash: sha(body) };
});
const incomingDates = new Set(incoming.map((i) => i.key));

// ── Clean-up of earlier script versions ──────────────────────────────────────

// (a) hidden-comment blocks: strip the comments, keep the content, remember it in the state file.
history = history.replace(V2_RE, (_all, kind, d, version, hash, inner) => {
  const [mm, dd, yy] = d.split('/');
  const key = dateKey(mm, dd, yy);
  const text = inner.replace(/\s+$/, '');
  state[key] ??= {};
  state[key][kind] ??= { version: Number(version), sha: hash, text };
  return text;
});
if (history !== original) summary.push('Removed hidden markers from earlier entries (content kept)');

// (b) very first format with "#### ESSR ..." titles: regenerated for the dates being committed.
const staleDates = [];
history = history.replace(V1_RE, (block, d) => {
  const [mm, dd, yy] = d.split('/');
  if (incomingDates.has(dateKey(mm, dd, yy))) {
    summary.push(`Removed old-format entry for ${d} (regenerated below)`);
    return '';
  }
  staleDates.push(d);
  return block;
});
if (staleDates.length) {
  fail(
    `History still has old-format entries with "ESSR ..." titles for: ${staleDates.join(', ')}.\n` +
      `${LOG} Restore History from Git (or your backup) and commit again.`,
  );
}

// ── Apply the staged reports ─────────────────────────────────────────────────

for (const { kind, file, key, body, hash } of incoming) {
  state[key] ??= {};
  const current = state[key][kind];
  const tag = `${kind === 'today' ? 'Today' : 'Teams'} ${key}`;

  if (current && !history.includes(current.text)) {
    fail(
      `The ${tag} entry in History was edited by hand, so it cannot be located.\n` +
        `${LOG} Delete that entry from History and the "${key}" -> "${kind}" item from ${STATE_FILE}, then commit again.`,
    );
  }

  if (current && current.sha === hash) {
    summary.push(`${tag}: no changes, skipped`);
    continue;
  }

  if (!current && hasManualHeading(history, state, key)) {
    fail(
      `History already has a manually written entry for ${key}.\n` +
        `${LOG} Remove that entry from History (or change the date in ${file}) and commit again.`,
    );
  }

  const version = current ? current.version + 1 : 1;
  const text = renderBlock(key, version, body);

  if (current) {
    history = history.replace(current.text, () => text);
  } else {
    const otherKind = kind === 'today' ? 'teams' : 'today';
    const other = state[key][otherKind];
    if (other && history.includes(other.text)) {
      // Long report (Today) always goes before the short report (Teams) of the same date.
      history =
        kind === 'today'
          ? history.replace(other.text, () => `${text}\n\n${other.text}`)
          : history.replace(other.text, () => `${other.text}\n\n${text}`);
    } else {
      history = `${history.trimEnd()}\n\n${text}\n`;
    }
  }

  state[key][kind] = { version, sha: hash, text };
  summary.push(`${tag}: ${current ? `updated (v${version})` : 'added'}`);
}

// Keep the state file small: remember only the most recent dates.
const asTime = (k) => {
  const [m, d, y] = k.split('/').map(Number);
  return Date.UTC(y, m - 1, d);
};
const recent = Object.keys(state).sort((a, b) => asTime(b) - asTime(a)).slice(0, KEEP_DATES_IN_STATE);
for (const key of Object.keys(state)) if (!recent.includes(key) && !incomingDates.has(key)) delete state[key];

summary.forEach((line) => console.log(`${LOG} ${line}`));

const newState = `${JSON.stringify(state, null, 2)}\n`;
if (history === original && newState === stateRaw) process.exit(0);

if (DRY_RUN) {
  console.log(`${LOG} Dry run: nothing was written.`);
  process.exit(0);
}

writeFileSync(join(root, HISTORY_FILE), (hasBom ? '\uFEFF' : '') + history.replace(/\n/g, eol), 'utf8');
writeFileSync(join(root, STATE_FILE), newState, 'utf8');
git(['add', '--', HISTORY_FILE, STATE_FILE], root);
console.log(`${LOG} History updated and staged.`);
