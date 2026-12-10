import weightCss from './weights.css?raw';
import weightHtml from './weights.html?raw';
import common from './type-study.css?raw';
import summary from './summary.css?raw';
import metricCss from './metrics.css?raw';
import metricHtml from './metrics.html?raw';
import css from './typography.css?raw';
import html from './typography.html?raw';
import headingCss from './headings.css?raw';
import headingHtml from './headings.html?raw';

function example(styles, markup) {
  const code = `<style>\n${common}\n${styles}</style>\n${markup}`;
  return {
    render: () => code,
    parameters: { docs: { source: { code, language: 'html' } } },
  };
}

export default {
  title: 'Основы/Типографика',
  parameters: {
    controls: { disable: true },
    actions: { disable: true },
    interactions: { disable: true },
  },
};

export const Comparison = {
  name: 'Таблица и сводка',
  ...example(summary + css, html),
};

export const Headings = {
  name: 'Заголовки',
  ...example(headingCss, headingHtml),
};

export const Metrics = {
  name: 'Показатели и подписи',
  ...example(summary + metricCss, metricHtml),
};

export const Weights = {
  name: 'Насыщенность',
  ...example(summary + weightCss, weightHtml),
};
