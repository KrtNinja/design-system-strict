import palette from '../docs/color-pairs.json';
import { contrast } from './color-contrast.js';
import css from './colors.css?raw';
import html from './colors.html?raw';
import schemes from './color-schemes.html?raw';

function properties(colors) {
  return Object.entries(colors).map(([role, hex]) => `  --${role}: ${hex};`).join('\n');
}

function formatContrast(ratio) {
  return ratio.toLocaleString('ru-RU', { maximumFractionDigits: 2 }) + ':1';
}

function pairCard({ label, sample, foreground, background }) {
  const values = Object.entries(palette.themes).map(([name, theme]) => {
    const ink = theme[foreground] ?? palette.common[foreground];
    const fill = theme[background] ?? palette.common[background];
    const ratio = contrast(ink, fill);
    return `<div class="pair-values pair-${name}">
      <span>${sample ? 'Текст' : 'Линия'} <code>${ink}</code></span>
      <span>Фон <code>${fill}</code></span>
      <span>Контраст ${formatContrast(ratio)}</span>
    </div>`;
  }).join('\n');

  return `<li>
    <div class="color-swatch" style="--swatch-bg: var(--${background}); --swatch-fg: var(--${foreground})">
      <span class="sample-${foreground}">${sample ?? ''}</span>
    </div>
    <div class="pair-caption"><h3>${label}</h3>${values}</div>
  </li>`;
}

function actionComparison() {
  const fill = palette.common.action;
  const options = [palette.themes.light.surface, palette.common['on-action']];
  const samples = options.map(ink => {
    const ratio = contrast(ink, fill);
    const verdict = ratio >= 4.5 ? 'Подходит для обычного текста' : 'Ниже порога для обычного текста';
    return `<li>
      <div class="color-swatch" style="--swatch-bg: ${fill}; --swatch-fg: ${ink}" aria-hidden="true">Сохранить</div>
      <div class="pair-caption">Текст <code>${ink}</code> · <strong>${formatContrast(ratio)}</strong><br>${verdict}</div>
    </li>`;
  });
  return `<p>Два варианта надписи на заливке <code>${fill}</code></p>
    <ul class="color-pairs scheme-samples">${samples.join('\n')}</ul>`;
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

const schemePage = schemes.replace('<!-- action comparison -->', actionComparison()).replace('<!-- previews -->', [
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
