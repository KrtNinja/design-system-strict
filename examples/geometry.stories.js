import scale from '../docs/geometry-scale.json';
import css from './geometry.css?raw';
import html from './geometry.html?raw';

const radii = scale.map(({ role, units }) =>
  `  --radius-${role}: calc(${units} * var(--radius-unit));`).join('\n');

const rows = scale.map(({ role, units, use }) => `
  <tr>
    <td><span class="radius-swatch" data-role="${role}" style="--swatch-radius: var(--radius-${role})" aria-hidden="true"></span></td>
    <th scope="row">${units}U <small>· ${units * 4} px</small></th>
    <td>${use}</td>
  </tr>`).join('');

const styles = `.geometry-guide {\n${radii}\n}\n${css}`;
const page = html.replace('<!-- radius rows -->', rows);
const code = `<style>\n${styles}</style>\n${page}`;

export default {
  title: 'Основы/Геометрия и скругления',
  parameters: {
    controls: { disable: true },
    actions: { disable: true },
    interactions: { disable: true },
    docs: { source: { code, language: 'html' } },
  },
};

export const Geometry = {
  name: 'Радиусы и рамки',
  render: () => code,
};
