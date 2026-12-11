import css from './sizing.css?raw';
import html from './sizing.html?raw';

const code = `<style>\n${css}</style>\n${html}`;

export default {
  title: 'Основы/Размеры и границы',
  parameters: {
    controls: { disable: true },
    actions: { disable: true },
    interactions: { disable: true },
    docs: { source: { code, language: 'html' } },
  },
};

export const Size = {
  name: 'Расчёт высоты',
  render: () => code,
};
