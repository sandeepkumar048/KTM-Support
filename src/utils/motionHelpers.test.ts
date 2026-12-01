import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatAnimatedMetric,
  getNextShowcaseIndex,
  parseMetricValue,
  resolveActiveSection,
} from './motionHelpers';

test('parseMetricValue extracts integer, decimal, and suffix units cleanly', () => {
  assert.deepEqual(parseMetricValue('140+'), {
    prefix: '',
    target: 140,
    decimals: 0,
    suffix: '+',
  });
  assert.deepEqual(parseMetricValue('4 hr'), {
    prefix: '',
    target: 4,
    decimals: 0,
    suffix: ' hr',
  });
  assert.deepEqual(parseMetricValue('99.4%'), {
    prefix: '',
    target: 99.4,
    decimals: 1,
    suffix: '%',
  });
  assert.deepEqual(parseMetricValue('7'), {
    prefix: '',
    target: 7,
    decimals: 0,
    suffix: '',
  });
});

test('formatAnimatedMetric interpolates smoothly from 0 to target value', () => {
  assert.equal(formatAnimatedMetric('140+', 0), '0+');
  assert.equal(formatAnimatedMetric('140+', 1), '140+');
  assert.equal(formatAnimatedMetric('99.4%', 0), '0.0%');
  assert.equal(formatAnimatedMetric('99.4%', 1), '99.4%');
  assert.equal(formatAnimatedMetric('4 hr', 1), '4 hr');

  // Clamps out-of-range progress safely
  assert.equal(formatAnimatedMetric('140+', -0.5), '0+');
  assert.equal(formatAnimatedMetric('140+', 1.5), '140+');
});

test('resolveActiveSection picks the deepest section at or above scroll cursor', () => {
  const sections = [
    { id: 'top', top: 0 },
    { id: 'partners', top: 720 },
    { id: 'equipment', top: 1500 },
    { id: 'services', top: 2800 },
    { id: 'about', top: 3600 },
  ];

  assert.equal(resolveActiveSection(sections, 0, 160), 'top');
  assert.equal(resolveActiveSection(sections, 600, 160), 'partners');
  assert.equal(resolveActiveSection(sections, 1400, 160), 'equipment');
  assert.equal(resolveActiveSection(sections, 3500, 160), 'about');
  assert.equal(resolveActiveSection([], 400, 160), 'top');
});

test('getNextShowcaseIndex cycles forward, backward, and handles empty lists', () => {
  assert.equal(getNextShowcaseIndex(0, 4), 1);
  assert.equal(getNextShowcaseIndex(3, 4), 0);
  assert.equal(getNextShowcaseIndex(0, 4, -1), 3);
  assert.equal(getNextShowcaseIndex(2, 0), 0);
});
