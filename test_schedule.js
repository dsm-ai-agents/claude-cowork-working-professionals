const assert = require('assert');
const { nextWorkshop } = require('./app.js');

assert.equal(nextWorkshop(new Date('2026-08-19T17:00:00Z')).toISOString(), '2026-08-20T00:30:00.000Z');
assert.equal(nextWorkshop(new Date('2026-08-20T01:00:00Z')).toISOString(), '2026-08-22T14:30:00.000Z');
assert.equal(nextWorkshop(new Date('2026-08-22T15:30:00Z')).toISOString(), '2026-08-27T00:30:00.000Z');
console.log('weekly IST workshop schedule checks passed');
