import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formatPrice, isValidPrice, isValidQuantity } from '../lib/pricing';

test('missing and invalid prices never appear as free products', () => {
  for (const value of [null, undefined, NaN, Infinity, -1, '10']) {
    assert.equal(isValidPrice(value), false);
    assert.equal(formatPrice(value), 'Consultar precio');
  }
});

test('explicit zero and positive prices are valid', () => {
  assert.equal(isValidPrice(0), true);
  assert.equal(isValidPrice(12.5), true);
  assert.equal(formatPrice(12.5), new Intl.NumberFormat('es-GT', { style: 'currency', currency: 'GTQ' }).format(12.5));
});

test('cart quantities must be positive safe integers', () => {
  for (const value of [0, -1, 1.5, Infinity, NaN, '2', Number.MAX_SAFE_INTEGER + 1]) {
    assert.equal(isValidQuantity(value), false);
  }
  assert.equal(isValidQuantity(1), true);
  assert.equal(isValidQuantity(10), true);
});
