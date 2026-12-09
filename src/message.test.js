import test from 'node:test';
import assert from 'node:assert/strict';
import { parseNumbers, formatNumbers, validateNumbers } from './message.js';

test('parses newlines, commas and mixed pasted input without losing leading zeros', () => {
  assert.deepEqual(parseNumbers('08123, 628456\r\n\n+628789, '), ['08123', '628456', '+628789']);
});
test('formats one or multiple numbers naturally', () => {
  assert.equal(formatNumbers(['08123']), '08123');
  assert.equal(formatNumbers(['1', '2', '3']), '1, 2, dan 3');
});
test('permits ten numbers and rejects overflow, empty input and nonnumbers', () => {
  assert.equal(validateNumbers(Array(10).fill('628123')), '');
  assert.ok(validateNumbers(Array(11).fill('628123')));
  assert.ok(validateNumbers([]));
  assert.ok(validateNumbers(['628abc']));
  assert.equal(validateNumbers(['+628123', '08123']), '');
});
