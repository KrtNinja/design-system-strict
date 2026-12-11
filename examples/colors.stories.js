import palette from '../docs/color-pairs.json';
import { contrast } from './color-contrast.js';
import css from './colors.css?raw';
import html from './colors.html?raw';

function properties(colors) {
  return Object.entries(colors).map(([role, hex]) => `  --${role}: ${hex};`).join('\n');
}

function pairCard({ label, sample, foreground, background }) {
  const values = Object.entries(palette.themes).map(([name, theme]) => {
    const ink = theme[foreground] ?? palette.common[foreground];
    const fill = theme[background] ?? palette.common[background];
    const ratio = contrast(ink, fill).toLocaleString('ru-RU', { maximumFractionDigits: 2 });
    return `<div class="pair-values pair-${name}">
      <span>${sample ? 'Текст' : 'Линия'} <code>${ink}</code></span>
      <span>Фон <code>${fill}</code></span>
      <span>Контраст ${ratio}:1</span>
    </div>`;
  }).join('\n');

  return `<li>
    <div class="color-swatch" style="--swatch-bg: var(--${background}); --swatch-fg: var(--${foreground})">
      <span class="sample-${foreground}">${sample ?? ''}</span>
    </div>
    <div class="pair-caption"><h3>${label}</h3>${values}</div>
  </li>`;
}

const themes = `.color-guide {\n${properties(palette.common)}\n${properties(palette.themes.light)}\n}
.color-guide:has([value="dark"]:checked) {\n${properties(palette.themes.dark)}\n}`;
let page = html;
for (const [name, pairs] of Object.entries(palette.groups)) {
  page = page.replace(`<!-- ${name} -->`, pairs.map(pairCard).join('\n'));
}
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
