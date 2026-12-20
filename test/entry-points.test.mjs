import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import * as root from 'nepal-administrative-map';
import * as core from 'nepal-administrative-map/core';

const require = createRequire(import.meta.url);

for (const [format, map, data] of [
  ['ESM', root, core],
  ['CommonJS', require('nepal-administrative-map'), require('nepal-administrative-map/core')],
]) {
  test(`${format}: choropleths accept regions from /core`, () => {
    const region = data.Nepal.localLevels[0];
    const choropleth = new map.Choropleth({
      values: new Map([[region, 1]]),
      scale: map.ColorScale.sequential('#fff8e1', '#e65100'),
    });
    assert.ok(choropleth.colorOf(map.Nepal.byCode(region.code)));
    assert.strictEqual(map.NepalMapData, data.NepalMapData);
  });
}
