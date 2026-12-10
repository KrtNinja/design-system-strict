import css from './typography.css?raw';
import html from './typography.html?raw';

const code = `<style>\n${css}</style>\n${html}`;

export default {
  title: 'Основы/Типографика',
  parameters: {
    controls: { disable: true },
    actions: { disable: true },
    interactions: { disable: true },
    docs: { source: { code, language: 'html' } },
  },
};

export const Screen = {
  name: 'Пример экрана',
  render: () => code,
};
