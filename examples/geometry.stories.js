import scale from '../docs/geometry-scale.json';
import css from './geometry.css?raw';
import html from './geometry.html?raw';

const steps = scale.map(({ name, units, use }) => {
  const full = units === null;
  const radius = full ? '9999px' : `calc(${units} * var(--radius-unit))`;
  const size = full ? '½ меньшей стороны' : `${units}U · ${units * 4} px`;
  return `<li>
    <div class="sample-stage" aria-hidden="true"><span style="border-radius: ${radius}"></span></div>
    <h3>${name}</h3>
    <p class="sample-size">${size}</p>
    <p>${use}</p>
  </li>`;
}).join('\n');

const page = html.replace('<!-- steps -->', steps);
const code = `<style>\n${css}</style>\n${page}`;

export default {
  title: 'Основы/Скругления',
  parameters: {
    controls: { disable: true },
    actions: { disable: true },
    interactions: { disable: true },
    docs: { source: { code, language: 'html' } },
  },
};

export const Geometry = {
  name: 'Шкала радиусов',
  render: () => code,
};
