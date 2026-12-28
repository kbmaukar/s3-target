const test = require('node:test');
const assert = require('node:assert');
const { sum } = require('../src/sum');
test('adds two numbers', () => assert.strictEqual(sum(2, 3), 5));
test('adds a negative first argument', () => assert.strictEqual(sum(-1, 1), 0));
test('adds two negative arguments', () => assert.strictEqual(sum(-2, -3), -5));
test('adds two equal arguments', () => assert.strictEqual(sum(4, 4), 8));
