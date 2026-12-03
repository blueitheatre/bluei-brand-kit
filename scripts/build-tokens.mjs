#!/usr/bin/env node
// Builds tokens.css, tailwind.preset.cjs, colours.json and backgrounds/*.svg from tokens/tokens.json,
// then checks text contrast in both themes. No dependencies: `node scripts/build-tokens.mjs`.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const t = JSON.parse(readFileSync(join(root, 'tokens/tokens.json'), 'utf8'));
const HEADER = 'Generated from tokens/tokens.json by scripts/build-tokens.mjs. Do not edit by hand.';

// Leaf tokens: objects with $value. Keys starting with $ are metadata.
const leaves = (node, path = []) =>
  Object.entries(node).flatMap(([k, v]) =>
    k.startsWith('$') || typeof v !== 'object' || v === null ? [] :
    '$value' in v ? [[[...path, k], v]] : leaves(v, [...path, k]));

const css = [];
css.push(`/* ${HEADER} */`, '');
css.push(':root {');
for (const [p, v] of leaves(t.brand)) css.push(`  --bluei-${p.join('-')}: ${v.$value};`);
for (const [p, v] of leaves(t.gradient)) css.push(`  --bluei-gradient-${p.join('-')}: ${v.$value};`);
for (const [p, v] of leaves(t.icon)) css.push(`  --bluei-icon-${p.join('-')}: ${v.$value};`);
for (const [p, v] of leaves(t.font)) css.push(`  --bluei-font-${p.join('-')}: ${v.$value};`);
for (const g of ['space', 'radius', 'shadow', 'motion'])
  for (const [p, v] of leaves(t[g])) css.push(`  --bluei-${g}-${p.join('-')}: ${v.$value};`);
css.push('', '  /* Theme: dark is the default */', '  color-scheme: dark;');
for (const [p, v] of leaves(t.theme.dark)) css.push(`  --bluei-${p.join('-')}: ${v.$value};`);
css.push('}', '');
css.push('[data-theme="light"] {', '  color-scheme: light;');
for (const [p, v] of leaves(t.theme.light)) css.push(`  --bluei-${p.join('-')}: ${v.$value};`);
css.push('}', '');
css.push(`/* Opt-in base styles: add class="bluei" to <body>. */
.bluei {
  background: var(--bluei-bg);
  color: var(--bluei-text);
  font-family: var(--bluei-font-family-sans);
  font-size: var(--bluei-font-size-md);
  line-height: var(--bluei-font-line-height-normal);
}
.bluei a { color: var(--bluei-link); }
.bluei :focus-visible { outline: 2px solid var(--bluei-focus-ring); outline-offset: 2px; }
.bluei-bg-full { background: var(--bluei-gradient-full), var(--bluei-gradient-flat); }
.bluei-bg-glow { background: var(--bluei-gradient-glow), var(--bluei-gradient-flat); }
.bluei-bg-flat { background: var(--bluei-gradient-flat); }
`);
writeFileSync(join(root, 'tokens/tokens.css'), css.join('\n'));

// Tailwind preset: semantic colours point at the CSS variables so light/dark switching works.
const semantic = Object.fromEntries(leaves(t.theme.dark).map(([p]) => [p.join('-'), `var(--bluei-${p.join('-')})`]));
const brand = Object.fromEntries(leaves(t.brand).filter(([, v]) => v.status !== 'deprecated').map(([p, v]) => [p.join('-'), v.$value]));
const fromGroup = (g) => Object.fromEntries(leaves(t[g]).map(([p, v]) => [p.join('-'), v.$value]));
const preset = {
  theme: {
    extend: {
      colors: { bluei: { ...brand, ...semantic } },
      backgroundImage: { 'bluei-full': t.gradient.full.$value, 'bluei-glow': t.gradient.glow.$value },
      fontFamily: { sans: [t.font.family.sans.$value], mono: [t.font.family.mono.$value] },
      fontSize: Object.fromEntries(leaves(t.font.size).map(([p, v]) => [p.join('-'), v.$value])),
      borderRadius: fromGroup('radius'),
      boxShadow: Object.fromEntries(leaves(t.shadow).map(([p, v]) => [`bluei-${p.join('-')}`, v.$value])),
    },
  },
};
writeFileSync(join(root, 'tokens/tailwind.preset.cjs'),
  `// ${HEADER}\n// Usage: presets: [require('<path>/tokens/tailwind.preset.cjs')], and import tokens/tokens.css once.\nmodule.exports = ${JSON.stringify(preset, null, 2)};\n`);

// Flat palette for anything that just wants hexes.
const flat = { $source: HEADER };
for (const [p, v] of leaves(t.brand)) flat[p.join('-')] = { value: v.$value, role: v.$description };
writeFileSync(join(root, 'tokens/colours.json'), JSON.stringify(flat, null, 2) + '\n');

// Background SVGs (1920x1080, crop-to-fill). Parse the CSS gradients' geometry.
mkdirSync(join(root, 'backgrounds'), { recursive: true });
const svgBg = (css) => {
  const m = css.match(/ellipse ([\d.]+)% ([\d.]+)% at ([\d.]+)% ([\d.]+)%, (.*)\)$/);
  const [rx, ry, cx, cy] = m.slice(1, 5).map(Number);
  const stops = m[5].split(/,\s*(?=#)/).map((s) => s.trim().split(/\s+/))
    .map(([c, o]) => `<stop offset="${o}" stop-color="${c}"/>`).join('');
  const W = 1920, H = 1080;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMaxYMax slice">` +
    `<defs><radialGradient id="g" gradientUnits="userSpaceOnUse" cx="${W * cx / 100}" cy="${H * cy / 100}" r="${W * rx / 100}" ` +
    `gradientTransform="translate(${W * cx / 100} ${H * cy / 100}) scale(1 ${(H * ry) / (W * rx)}) translate(${-W * cx / 100} ${-H * cy / 100})">${stops}</radialGradient></defs>` +
    `<rect width="${W}" height="${H}" fill="${t.brand.ink.$value}"/><rect width="${W}" height="${H}" fill="url(#g)"/></svg>\n`;
};
writeFileSync(join(root, 'backgrounds/full-gradient.svg'), svgBg(t.gradient.full.$value));
writeFileSync(join(root, 'backgrounds/subtle-glow.svg'), svgBg(t.gradient.glow.$value));
writeFileSync(join(root, 'backgrounds/flat-dark.svg'),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="none"><rect width="1920" height="1080" fill="${t.brand.ink.$value}"/></svg>\n`);

// Contrast check (WCAG 2.x). Text pairs need 4.5:1; UI pairs need 3:1.
const lum = (hex) => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
let failed = 0;
for (const name of ['dark', 'light']) {
  const th = Object.fromEntries(leaves(t.theme[name]).map(([p, v]) => [p.join('-'), v.$value]));
  const checks = [
    ...['text', 'text-secondary', 'text-muted', 'link', 'danger', 'success', 'warning', 'info']
      .flatMap((fg) => ['bg', 'surface', 'surface-raised'].map((bg) => [fg, bg, 4.5])),
    ['on-action', 'action', 4.5], ['on-action', 'action-hover', 4.5], ['on-action', 'action-pressed', 4.5],
    ['focus-ring', 'bg', 3], ['border-strong', 'bg', name === 'dark' ? 1.5 : 2],
  ];
  for (const [fg, bg, min] of checks) {
    const r = ratio(th[fg], th[bg]);
    if (r < min) { failed++; console.log(`FAIL ${name}: ${fg} on ${bg} = ${r.toFixed(2)} (needs ${min})`); }
  }
}
console.log(failed ? `${failed} contrast check(s) failed` : 'All contrast checks pass');
console.log('Wrote tokens/tokens.css, tokens/tailwind.preset.cjs, tokens/colours.json, backgrounds/*.svg');
process.exit(failed ? 1 : 0);
