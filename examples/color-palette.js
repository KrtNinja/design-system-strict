import { contrast } from './color-contrast.js';

const labels = { light: 'Светлая тема', dark: 'Тёмная тема' };

export function colorThemes({ common, themes }) {
  return Object.entries(labels)
    .filter(([name]) => Object.hasOwn(themes, name))
    .map(([name, label]) => ({ name, label, colors: { ...common, ...themes[name] } }));
}

export function actionInks(colors) {
  const ink = colors['on-action'];
  const neutrals = [colors.surface, colors.page, colors.text];
  const alternative = neutrals.reduce((best, color) =>
    contrast(ink, color) > contrast(ink, best) ? color : best);
  return [alternative, ink];
}
