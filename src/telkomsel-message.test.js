import test from 'node:test';
import assert from 'node:assert/strict';
import dayjs from 'dayjs';
import { today, formatChatDate, normalizeTelkomselNumber, validateTelkomselNumber } from './telkomsel-message.js';

test('adds 0 only when a number does not begin with 0 or 62', () => {
  assert.equal(normalizeTelkomselNumber('82283775472'), '082283775472');
  assert.equal(normalizeTelkomselNumber('082283775472'), '082283775472');
  assert.equal(normalizeTelkomselNumber('6282283775472'), '6282283775472');
  assert.equal(normalizeTelkomselNumber(' 82283775472 '), '082283775472');
  assert.equal(normalizeTelkomselNumber(''), '');
});

test('rejects empty or nonnumeric numbers instead of silently modifying them', () => {
  for (const value of ['', '  ', '08abc', '+62822', '0822,0833', '08 22']) {
    assert.ok(validateTelkomselNumber(value));
  }
  assert.equal(validateTelkomselNumber('82283775472'), '');
  assert.equal(normalizeTelkomselNumber('08abc'), '08abc');
});

test('defaults to today locally and formats the chat date as DD/MM/YYYY', () => {
  assert.equal(today(), dayjs().format('YYYY-MM-DD'));
  assert.equal(formatChatDate('2026-12-06'), '06/12/2026');
  assert.equal(formatChatDate('2027-01-02'), '02/01/2027');
  assert.equal(formatChatDate(''), '…');
});
