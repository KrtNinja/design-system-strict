import palette from '../docs/color-pairs.json';
import { contrast } from './color-contrast.js';
import css from './colors.css?raw';
import html from './colors.html?raw';
import schemes from './color-schemes.html?raw';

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
.color-guide:has([value="dark"]:checked), .scheme-screen[data-scheme="dark"] {\n${properties(palette.themes.dark)}\n}`;
let page = html;
for (const [name, pairs] of Object.entries(palette.groups)) {
  page = page.replace(`<!-- ${name} -->`, pairs.map(pairCard).join('\n'));
}

function schemePreview(name, label) {
  return `<figure>
    <figcaption>${label}</figcaption>
    <div class="scheme-screen" data-scheme="${name}">
      <h3>Расписание</h3>
      <p class="scheme-date">Четверг, 18 июня</p>
      <div class="scheme-panel">
        <strong>Основы рисунка</strong>
        <p class="scheme-caption">18:30–19:30 · Мастерская 4</p>
        <span class="scheme-status">Осталось 2 места</span>
        <details>
          <summary>Программа занятия</summary>
          <p>Наброски с натуры карандашом и углём.</p>
        </details>
      </div>
    </div>
  </figure>`;
}

function schemeRow([role, label]) {
  const values = ['light', 'dark'].map(name => {
    const hex = palette.themes[name][role] ?? palette.common[role];
    return `<td><i aria-hidden="true" style="background-color: ${hex}"></i><code>${hex}</code></td>`;
  }).join('');
  return `<tr><th scope="row">${label}</th>${values}</tr>`;
}

function story(markup) {
  const code = `<style>\n${themes}\n${css}</style>\n${markup}`;
  return {
    parameters: { docs: { source: { code, language: 'html' } } },
    render: () => code,
  };
}

export default {
  title: 'Основы/Цвет',
  parameters: {
    controls: { disable: true },
    actions: { disable: true },
    interactions: { disable: true },
  },
};

const schemePage = schemes.replace('<!-- previews -->', [
  schemePreview('light', 'Светлая тема'),
  schemePreview('dark', 'Тёмная тема'),
].join('\n')).replace('<!-- scheme rows -->', Object.entries(palette.roleNames).map(schemeRow).join('\n'));

export const Schemes = {
  name: 'Цветовые схемы',
  ...story(schemePage),
};

export const Color = {
  name: 'Цветовые роли',
  ...story(page),
};
