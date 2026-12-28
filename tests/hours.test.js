import test from 'node:test';
import assert from 'node:assert/strict';
import { indiaHour, readHours } from '../src/lib/hours.js';

test('reads one daily opening time', () => {
  assert.deepEqual(readHours('Every day, 8 am to 10 pm'), { from: 8, to: 22 });
  assert.deepEqual(readHours('Daily 9:30 AM - 12 am'), { from: 9.5, to: 24 });
});

test('never guesses when the hours are not one simple line', () => {
  for (const t of ['', 'Every day, 8 am to 10 pm, closed 2 to 4', 'Monday to Saturday, 9 am to 9 pm', 'Every day, 8 am to 10 pm\nSunday closed', 'Every day, 6 pm to 2 am', 'सुबह 8 से रात 10', 'Open 24 hours']) assert.equal(readHours(t), null, t);
});

test('uses the time in India', () => assert.equal(indiaHour(Date.UTC(2026, 0, 1, 20, 0)), 1.5));
