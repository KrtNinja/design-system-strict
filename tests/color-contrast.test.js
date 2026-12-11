import assert from 'node:assert/strict';
import test from 'node:test';
import palette from '../docs/color-pairs.json' with { type: 'json' };
import { contrast } from '../examples/color-contrast.js';

test('Контраст чёрного и белого равен 21:1', () => {
  assert.equal(contrast('#000000', '#ffffff'), 21);
});

test('Оба цвета для расчёта контраста должны иметь формат #RRGGBB', () => {
  for (const invalid of ['#26262600', '#26262680', '#FFF', '#12345Z', '262626']) {
    assert.throws(() => contrast(invalid, '#FFFFFF'), /#RRGGBB/);
    assert.throws(() => contrast('#FFFFFF', invalid), /#RRGGBB/);
  }
});

for (const [name, theme] of Object.entries(palette.themes)) {
  test(`В таблице схем есть значение каждой роли для темы ${name}`, () => {
    const roles = Object.keys({ ...palette.common, ...theme }).sort();
    assert.deepEqual(Object.keys(palette.roleNames).sort(), roles);
  });

  test(`Контраст цветовых пар в теме ${name}`, () => {
    const colors = { ...palette.common, ...theme };
    function check(foreground, background) {
      const ratio = contrast(colors[foreground], colors[background]);
      const minimum = ['outline', 'focus'].includes(foreground) ? 3 : 4.5;
      assert.ok(ratio >= minimum, `${foreground} / ${background}: ${ratio} < ${minimum}`);
    }

    for (const { foreground, background } of Object.values(palette.groups).flat()) {
      if (foreground !== 'divider') check(foreground, background);
    }
    for (const foreground of ['text', 'link', 'outline', 'focus']) check(foreground, 'page');
    check('secondary', 'surface');
  });
}
