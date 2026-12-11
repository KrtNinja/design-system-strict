import css from './density.css?raw';
import html from './density.html?raw';

const code = `<style>\n${css}</style>\n${html}`;

export default {
  title: 'Основы/Отступы и плотность',
  parameters: {
    controls: { disable: true },
    actions: { disable: true },
    interactions: { disable: true },
    docs: { source: { code, language: 'html' } },
  },
};

export const Screen = {
  name: 'Предложение · сводка и журнал',
  render: () => code,
};
