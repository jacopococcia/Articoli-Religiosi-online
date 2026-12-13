import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ANGEL_TARGET_PATH,
  createRandomFlightPass,
  evaluateFlightPosition,
} from './floatingAngel';

test('ANGEL_TARGET_PATH points to medaglietta-angelo-custode-battesimo product page', () => {
  assert.equal(ANGEL_TARGET_PATH, '/prodotto/medaglietta-angelo-custode-battesimo');
});

test('createRandomFlightPass generates safe visible vertical ratios and calm durations', () => {
  for (let i = 0; i < 100; i += 1) {
    const pass = createRandomFlightPass();
    assert.ok(pass.startYRatio >= 0.16 && pass.startYRatio <= 0.70);
    assert.ok(pass.endYRatio >= 0.16 && pass.endYRatio <= 0.70);
    assert.ok(pass.durationMs >= 15500 && pass.durationMs <= 23000);
    assert.ok(pass.pauseBeforeNextMs >= 2600 && pass.pauseBeforeNextMs <= 7000);
  }
});

test('evaluateFlightPosition glides left-to-right entering and exiting screen within visible height', () => {
  const pass = createRandomFlightPass(() => 0.5);
  const vw = 1440;
  const vh = 900;

  const entry = evaluateFlightPosition(pass, 0, vw, vh);
  const mid = evaluateFlightPosition(pass, 0.5, vw, vh);
  const exit = evaluateFlightPosition(pass, 1, vw, vh);

  assert.ok(entry.x < 0, 'angel must enter from off-screen left');
  assert.ok(mid.x > 0 && mid.x < vw, 'angel must pass through visible viewport');
  assert.ok(exit.x > vw, 'angel must exit off-screen right');

  for (const p of [0, 0.25, 0.5, 0.75, 1]) {
    const pos = evaluateFlightPosition(pass, p, vw, vh);
    assert.ok(pos.y >= 82 && pos.y <= vh - 108, `y=${pos.y} must remain inside visible viewport`);
  }
});
