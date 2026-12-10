import css from './unit.css?raw';
import html from './unit.html?raw';

const example = `<style>\n${css}</style>\n${html}`;

export default {
  title: 'Основы/Единица измерения',
  parameters: {
    controls: { disable: true },
    actions: { disable: true },
    interactions: { disable: true },
    docs: { source: { code: example, language: 'html' } },
  },
};

export const Unit = {
  name: 'Расчёт U',
  render: () => example,
};
