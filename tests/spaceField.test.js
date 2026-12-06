import assert from "node:assert/strict";
import { test } from "node:test";
import { createSpaceField } from "../src/lib/spaceField.js";

function seededRandom(seed) {
  return () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 2 ** 32;
  };
}

test("each region has one distinct object and every star stays inside the viewport", () => {
  for (let seed = 0; seed < 100; seed++) {
    const field = createSpaceField(seededRandom(seed));
    assert.equal(field.stars.length, 72);
    assert.equal(field.streaks.length, 3);
    assert.equal(new Set(field.objects.map(object => object.variant)).size, 6);
    for (const object of [...field.stars, ...field.objects]) {
      assert.ok(object.x >= 0 && object.x < 100);
      assert.ok(object.y >= 0 && object.y < 100);
    }
    assert.equal(field.objects.filter(object => object.y < 30).length, 3);
    assert.equal(field.objects.filter(object => object.y > 70).length, 3);
  }
});

test("departure, arrival, and a fresh visit have different arrangements", () => {
  const random = seededRandom(42);
  const departure = createSpaceField(random);
  const arrival = createSpaceField(random);
  const nextVisit = createSpaceField(random);
  assert.notDeepEqual(departure.stars, arrival.stars);
  assert.notDeepEqual(departure.objects, arrival.objects);
  assert.notDeepEqual(arrival.objects, nextVisit.objects);
});
