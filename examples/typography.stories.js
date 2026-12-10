import css from './typography.css?raw';
import html from './typography.html?raw';

const example = `<style>\n${css}</style>\n${html}`;

export default {
  title: 'Основы/Типографика',
  parameters: {
    controls: { disable: true },
    actions: { disable: true },
    interactions: { disable: true },
    docs: { source: { code: example, language: 'html' } },
  },
};

export const Comparison = {
  name: 'Таблица и сводка',
  render: () => example,
};
