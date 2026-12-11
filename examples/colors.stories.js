import palette from '../docs/color-pairs.json';
import { contrast } from './color-contrast.js';
import css from './colors.css?raw';
import html from './colors.html?raw';

function properties(theme) {
  return Object.entries(theme).map(([role, hex]) => `  --${role}: ${hex};`).join('\n');
}

function sample({ foreground, sample }) {
  if (foreground === 'outline') return '<span class="sample-outline"></span>';
  if (foreground === 'link') return `<span class="sample-link">${sample}</span>`;
  return sample;
}

function pairCard(pair) {
  const { foreground, background, label } = pair;
  const values = Object.entries(palette.themes).map(([name, theme]) => {
    const ink = theme[foreground];
    const fill = theme[background];
    const ratio = contrast(ink, fill).toLocaleString('ru-RU', { maximumFractionDigits: 2 });
    return `<small class="pair-${name}">${ink} / ${fill} · ${ratio}:1</small>`;
  }).join('\n');

  return `<li>
    <div class="color-swatch" aria-hidden="true" style="--swatch-bg: var(--${background}); --swatch-fg: var(--${foreground})">${sample(pair)}</div>
    <div class="pair-caption"><strong>${label}</strong>${values}</div>
  </li>`;
}

const themes = `.color-guide {\n${properties(palette.themes.light)}\n}
.color-guide:has([value="dark"]:checked) {\n${properties(palette.themes.dark)}\n}`;
const page = html.replace('<!-- surface pairs -->', palette.surfacePairs.map(pairCard).join('\n'))
  .replace('<!-- state pairs -->', palette.statePairs.map(pairCard).join('\n'));
const code = `<style>\n${themes}\n${css}</style>\n${page}`;

export default {
  title: 'Основы/Цвет',
  parameters: {
    controls: { disable: true },
    actions: { disable: true },
    interactions: { disable: true },
    docs: { source: { code, language: 'html' } },
  },
};

export const Color = {
  name: 'Назначения и контраст',
  render: () => code,
};
