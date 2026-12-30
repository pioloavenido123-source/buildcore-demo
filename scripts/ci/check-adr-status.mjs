#!/usr/bin/env node
// Portable, read-only ADR convention check. No packages or project configuration needed.
import { readFileSync, readdirSync } from 'node:fs';
import { basename, dirname, resolve } from 'node:path';

const USAGE = 'Usage: node check-adr-status.mjs --decisions <dir> [--index <file>]';
// Keep these six forms identical to the shipped convention.
const STATUS_FORMS = [
  { kind: 'accepted', re: /^Accepted$/ },
  { kind: 'accepted', re: /^Accepted \(amended by ADR-\d{3}(, ADR-\d{3})*\)$/ },
  { kind: 'accepted', re: /^Accepted \(amended in place \d{4}-\d{2}-\d{2}\)$/ },
  { kind: 'proposed', re: /^Proposed$/ },
  { kind: 'deprecated', re: /^Deprecated — superseded by ADR-(\d{3})$/ },
  { kind: 'superseded', re: /^Superseded — see \S.*$/ },
];
const DEPRECATED_BANNER = /^> ⚠️ \*\*DEPRECATED\.\*\* Not an authority\. Active decision: \[ADR-(\d{3})\]\((adr-\d{3}-[^)]+\.md)\)\. Preserved for history only\.$/;
const SUPERSEDED_BANNER = /^> ⚠️ \*\*SUPERSEDED\.\*\* Not an authority\. .+ Preserved for history only\.$/;

function check(decisions, index) {
  const violations = [];
  const fail = (file, message) => violations.push(`${file}: ${message}`);
  const files = readdirSync(decisions).filter((f) => /^adr-\d{3}-.+\.md$/.test(f)).sort();
  const adrs = new Map();
  const records = [];
  for (const name of files) {
    const file = resolve(decisions, name);
    const num = name.slice(4, 7);
    const lines = readFileSync(file, 'utf8').split(/\r?\n/);
    const all = lines.filter((l) => l.startsWith('**Status:**'));
    if (all.length !== 1) fail(file, `expected exactly one **Status:** line, found ${all.length}`);
    const idx = lines.findIndex((l) => l.startsWith('**Status:**'));
    const status = idx < 0 ? '' : lines[idx].slice('**Status:**'.length).trim();
    if (idx < 0 || idx >= 10) fail(file, 'no **Status:** line within the first 10 lines');
    const form = STATUS_FORMS.find((f) => f.re.test(status));
    if (!form && idx >= 0) fail(file, `unrecognised status "${status}"`);
    const adr = { file, name, num, lines, status, kind: form?.kind,
      valid: all.length === 1 && idx >= 0 && idx < 10 && !!form,
      target: form?.kind === 'deprecated' ? status.match(form.re)[1] : null };
    records.push(adr);
    if (adrs.has(num)) {
      fail(file, `duplicate ADR-${num} identity (also ${adrs.get(num).file})`);
      // An ambiguous identity cannot serve as a terminal authority.
      adrs.get(num).valid = false;
      adr.valid = false;
    } else adrs.set(num, adr);
  }

  for (const { file, num, kind, target, lines } of records) {
    if (kind !== 'deprecated' && kind !== 'superseded') continue;
    const h1 = lines.findIndex((l) => /^#\s+/.test(l));
    const heading = h1 < 0 ? '' : lines[h1].replace(/^#\s+/, '');
    if (!/^~~.+~~$/.test(heading)) fail(file, 'deprecated/superseded ADR heading must be struck through (~~ … ~~)');
    const banner = lines.slice(h1 + 1).find((l) => l.trim() !== '') ?? '';
    if (kind === 'superseded') {
      if (!SUPERSEDED_BANNER.test(banner)) fail(file, 'missing SUPERSEDED banner as first line after the heading');
      continue;
    }
    const dest = adrs.get(target);
    const m = banner.match(DEPRECATED_BANNER);
    if (!m) fail(file, 'missing DEPRECATED banner as first line after the heading');
    else {
      if (m[1] !== target) fail(file, `banner points to ADR-${m[1]} but status points to ADR-${target}`);
      if (!dest || m[2] !== dest.name) fail(file, `banner link ${m[2]} must match ADR-${target} filename${dest ? ` ${dest.name}` : ''}`);
    }
    if (target === num) fail(file, 'ADR is deprecated in favour of itself');
    else if (!dest?.valid) fail(file, `superseded by ADR-${target}, which does not exist or has no unique valid status`);
    else if (dest.kind === 'deprecated' || dest.kind === 'superseded')
      fail(file, `superseded by ADR-${target}, which is itself ${dest.kind} — point to the terminal authority`);
  }

  if (index) {
    const rows = new Map();
    for (const line of readFileSync(index, 'utf8').split(/\r?\n/)) {
      // Parse ADR-labelled table rows even when their link is broken, so they cannot hide.
      const label = line.match(/^\|\s*\[ADR-(\d{3})\]/);
      if (!label) continue;
      const num = label[1];
      if (rows.has(num)) fail(index, `ADR-${num} listed more than once`);
      rows.set(num, true);
      const m = line.match(/^\|\s*\[ADR-\d{3}\]\(([^)]+)\)\s*\|.*\|\s*([^|]+?)\s*\|\s*$/);
      if (!m) { fail(index, `ADR-${num} has a malformed ADR table row`); continue; }
      const [, link, status] = m;
      const adr = adrs.get(num);
      if (!adr) fail(index, `ADR-${num} is listed but ${link} does not exist in ${decisions}`);
      else {
        if (resolve(dirname(index), link) !== adr.file) fail(index, `ADR-${num} links to ${link}, expected ${adr.file}`);
        if (status !== adr.status) fail(index, `ADR-${num} status "${status}" disagrees with file status "${adr.status}"`);
      }
    }
    for (const { num, name } of records)
      if (!rows.has(num)) fail(index, `ADR-${num} (${name}) is missing from the ADR table`);
  }
  for (const violation of violations.sort()) console.error(violation);
  console.log(`${files.length} ADRs checked, ${violations.length} violations`);
  return violations.length ? 1 : 0;
}

try {
  const args = process.argv.slice(2);
  if (args.length === 1 && args[0] === '--help') {
    console.log(`${USAGE}\nExit codes: 0 clean, 1 violations, 2 invocation/I/O error.`);
  } else {
    const options = new Map();
    for (let i = 0; i < args.length; i += 2) {
      const key = args[i];
      if (!['--decisions', '--index'].includes(key)) throw new Error(`unknown argument: ${key}`);
      if (options.has(key)) throw new Error(`duplicate argument: ${key}`);
      if (!args[i + 1] || args[i + 1].startsWith('--')) throw new Error(`missing value for ${key}`);
      options.set(key, resolve(args[i + 1]));
    }
    if (!options.has('--decisions')) throw new Error('--decisions is required');
    process.exitCode = check(options.get('--decisions'), options.get('--index'));
  }
} catch (error) {
  console.error(`${basename(process.argv[1])}: ${error.message}\n${USAGE}`);
  process.exitCode = 2;
}
