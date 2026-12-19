import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { formatNationalsDates, nationalsAvailable, nationalsStatus } from '../src/nationals.js';
import { resolveRoute } from '../src/routes.js';

test('formats single days and ranges without shifting the calendar date', () => {
  assert.equal(formatNationalsDates('2027-01-10', ''), '10 January 2027');
  assert.equal(formatNationalsDates('2027-01-08', '2027-01-14'), '8 to 14 January 2027');
  assert.equal(formatNationalsDates('2027-01-30', '2027-02-02'), '30 January to 2 February 2027');
  assert.equal(formatNationalsDates('2027-12-31', '2028-01-02'), '31 December 2027 to 2 January 2028');
  assert.throws(() => formatNationalsDates('2027-02-30', ''), RangeError);
  assert.throws(() => formatNationalsDates('2027-01-10', '2027-01-09'), RangeError);
});

test('uses local calendar days and includes the end date', () => {
  const today = new Date(2026, 11, 17, 15);
  assert.equal(nationalsStatus('2026-12-10', '2026-12-14', today), 'Finished');
  assert.equal(nationalsStatus('2026-12-15', '2026-12-17', today), 'Happening now');
  assert.equal(nationalsStatus('2026-12-18', '', today), 'Coming up · 1 day to go');
  assert.equal(nationalsStatus('2026-12-20', '2026-12-22', today), 'Coming up · 3 days to go');
});

test('requires a name and a start date', () => {
  assert.equal(nationalsAvailable({ eventName: '', startDate: '2027-01-10' }), false);
  assert.equal(nationalsAvailable({ eventName: 'Event', startDate: '' }), false);
  assert.equal(nationalsAvailable({ eventName: 'Event', startDate: '2027-01-10' }), true);
});

test('resolves Nationals only when visible and redirects the legacy URL', () => {
  const withNationals = ['home', 'progress', 'nationals'];
  const withoutNationals = ['home', 'progress'];
  assert.deepEqual(resolveRoute('#/nationals', withNationals), { page: 'nationals' });
  assert.deepEqual(resolveRoute('#/nationals', withoutNationals), { page: 'wrong' });
  assert.deepEqual(resolveRoute('#/progress?nationals', withNationals), { page: 'nationals', redirect: '#/nationals' });
  assert.deepEqual(resolveRoute('#/progress?nationals', withoutNationals), { page: 'wrong', redirect: '#/nationals' });
});
