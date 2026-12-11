import palette from '../docs/color-pairs.json';
import { contrast } from './color-contrast.js';
import { actionInks, colorThemes } from './color-palette.js';
import css from './colors.css?raw';
import html from './colors.html?raw';
import schemes from './color-schemes.html?raw';

const themes = colorThemes(palette);
const firstTheme = themes[0];

function properties(colors) {
  return Object.entries(colors).map(([role, hex]) => `  --${role}: ${hex};`).join('\n');
}

function formatContrast(ratio) {
  return ratio.toLocaleString('ru-RU', { maximumFractionDigits: 2 }) + ':1';
}

function pairCard({ label, sample, foreground, background }) {
  const values = themes.map(({ name, colors }) => {
    const ink = colors[foreground];
    const fill = colors[background];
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

function actionComparison({ colors }, caption) {
  const fill = colors.action;
  const samples = actionInks(colors).map(ink => {
    const ratio = contrast(ink, fill);
    const verdict = ratio >= 4.5 ? 'Подходит для обычного текста' : 'Ниже порога для обычного текста';
    return `<li>
      <div class="color-swatch" style="--swatch-bg: ${fill}; --swatch-fg: ${ink}" aria-hidden="true">Сохранить</div>
      <div class="pair-caption">Текст <code>${ink}</code> · <strong>${formatContrast(ratio)}</strong><br>${verdict}</div>
    </li>`;
  });
  return `<p>${caption} <code>${fill}</code></p>
    <ul class="color-pairs scheme-samples">${samples.join('\n')}</ul>`;
}

const themeCss = themes.map(({ name, colors }, index) => {
  const guide = index === 0 ? '.color-guide' : `.color-guide:has([value="${name}"]:checked)`;
  return `${guide}, .scheme-screen[data-scheme="${name}"] {\n  color-scheme: ${name};\n${properties(colors)}\n}`;
}).join('\n');

function themePicker() {
  if (themes.length === 1) return `<p>${firstTheme.label}</p>`;
  const radios = themes.map(({ name, label }, index) =>
    `<label><input type="radio" name="color-scheme" value="${name}"${index === 0 ? ' checked' : ''}> ${label}</label>`);
  return `<fieldset class="scheme-picker"><legend>Тема оформления</legend>\n${radios.join('\n')}</fieldset>`;
}

let page = html.replace('<!-- theme picker -->', themePicker());
for (const [name, pairs] of Object.entries(palette.groups)) {
  page = page.replace(`<!-- ${name} -->`, pairs.map(pairCard).join('\n'));
}

function schemePreview({ name, label }) {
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
  const values = themes.map(({ colors }) => {
    const hex = colors[role];
    return `<td><i aria-hidden="true" style="background-color: ${hex}"></i><code>${hex}</code></td>`;
  }).join('');
  return `<tr><th scope="row">${label}</th>${values}</tr>`;
}

function story(markup) {
  const code = `<style>\n${themeCss}\n${css}</style>\n${markup}`;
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

const sameAction = themes.every(({ colors }) =>
  colors.action === firstTheme.colors.action && colors['on-action'] === firstTheme.colors['on-action']);
const comparison = sameAction
  ? actionComparison(firstTheme, 'Два варианта надписи на заливке')
  : themes.map(theme => actionComparison(theme, `${theme.label}, заливка`)).join('\n');

const schemePage = schemes
  .replace('<!-- action comparison -->', comparison)
  .replace('<!-- previews -->', themes.map(schemePreview).join('\n'))
  .replace('<!-- theme headers -->', themes.map(({ label }) => `<th scope="col">${label}</th>`).join(''))
  .replace('<!-- scheme rows -->', Object.entries(palette.roleNames).map(schemeRow).join('\n'));

export const Schemes = {
  name: 'Цветовые схемы',
  ...story(schemePage),
};

export const Color = {
  name: 'Цветовые роли',
  ...story(page),
};
