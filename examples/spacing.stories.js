import css from './spacing.css?raw';
import html from './spacing.html?raw';
import scale from './spacing-scale.json';

function rows(steps) {
  return steps.map(({ units, use }) => `
    <tr>
      <th scope="row">${units.toLocaleString('ru-RU')}U</th>
      <td><span class="spacing-value">${units * 4} px</span><i aria-hidden="true" style="--steps: ${units}"></i></td>
      <td>${use}</td>
    </tr>`).join('');
}

const page = html.replace('<!-- layout -->', rows(scale.layout))
  .replace('<!-- detail -->', rows(scale.detail));
const code = `<style>\n${css}</style>\n${page}`;

export default {
  title: 'Основы/Отступы',
  parameters: {
    controls: { disable: true },
    actions: { disable: true },
    interactions: { disable: true },
    docs: { source: { code, language: 'html' } },
  },
};

export const Overview = {
  name: 'Шкала и применение · предложение',
  render: () => code,
};
