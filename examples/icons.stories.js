import scale from '../docs/icon-scale.json';
import css from './icons.css?raw';
import html from './icons.html?raw';

function iconSize(step) {
  return `calc(${step.units} * var(--${step.base.toLowerCase()}))`;
}

const steps = Object.values(scale).map(step => `<li>
  <div class="scale-sample" style="--size: ${iconSize(step)}">
    <svg aria-hidden="true" viewBox="0 0 24 24"><use href="#strict-clock"/></svg>
    <strong>${step.units * 4} px · ${step.units}${step.base}</strong>
  </div>
  <h3>${step.name}</h3>
  <p>${step.use}</p>
</li>`).join('\n');

const page = html.replace('<!-- scale -->', steps)
  .replace('class="icon-line"', `class="icon-line" style="--inline-icon: ${iconSize(scale.body)}"`);
const code = `<style>\n${css}</style>\n${page}`;

export default {
  title: 'Основы/Иконки',
  parameters: {
    controls: { disable: true },
    actions: { disable: true },
    interactions: { disable: true },
    docs: { source: { code, language: 'html' } },
  },
};

export const Icons = {
  name: 'Размер и выравнивание',
  render: () => code,
};
