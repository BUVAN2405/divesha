import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateBundlePrice,
  formatINR,
  calculateCartSummary,
  filterRackProducts,
  formatDuration,
  LookItem,
  CartItem,
  RackItem,
} from './sareeUtils';

test('calculateBundlePrice applies 10% discount to total correctly', () => {
  const items: LookItem[] = [
    { id: '1', name: 'Silk Saree', category: 'saree', price: 65000, image: '' },
    { id: '2', name: 'Raw Silk Blouse', category: 'blouse', price: 8500, image: '' },
    { id: '3', name: 'Temple Choker', category: 'choker', price: 14000, image: '' },
  ];
  const result = calculateBundlePrice(items);
  assert.equal(result.subtotal, 87500);
  assert.equal(result.discount, 8750);
  assert.equal(result.finalPrice, 78750);
});

test('calculateBundlePrice handles empty items array safely', () => {
  const result = calculateBundlePrice([]);
  assert.equal(result.subtotal, 0);
  assert.equal(result.discount, 0);
  assert.equal(result.finalPrice, 0);
});

test('formatINR formats currency with rupee symbol and thousands commas', () => {
  const formatted = formatINR(145000);
  assert.match(formatted, /1,45,000/);
});

test('calculateCartSummary computes total items, shipping, gst, and grand total', () => {
  const cart: CartItem[] = [
    { id: '1', name: 'Kanchipuram Silk', price: 50000, image: '', quantity: 2 },
    { id: '2', name: 'Embroidered Blouse', price: 10000, image: '', quantity: 1 },
  ];
  const summary = calculateCartSummary(cart);
  assert.equal(summary.totalItems, 3);
  assert.equal(summary.subtotal, 110000);
  assert.equal(summary.shipping, 0); // Free shipping over 15000
  assert.equal(summary.gst, 5500); // 5% of 110000
  assert.equal(summary.grandTotal, 115500);
});

test('calculateCartSummary applies shipping below 15000', () => {
  const cart: CartItem[] = [
    { id: '3', name: 'Silk Stole', price: 8000, image: '', quantity: 1 },
  ];
  const summary = calculateCartSummary(cart);
  assert.equal(summary.shipping, 500);
  assert.equal(summary.subtotal, 8000);
});

test('filterRackProducts filters items by category or returns all', () => {
  const products: RackItem[] = [
    { id: '1', name: 'Saree 1', category: 'Silk Sarees', price: 45000, imageFront: '', imageBack: '', fabric: '', color: '', weave: '' },
    { id: '2', name: 'Blouse 1', category: 'Blouses', price: 9000, imageFront: '', imageBack: '', fabric: '', color: '', weave: '' },
    { id: '3', name: 'Saree 2', category: 'Checked Sarees', price: 52000, imageFront: '', imageBack: '', fabric: '', color: '', weave: '' },
  ];

  const all = filterRackProducts(products, 'All pieces');
  assert.equal(all.length, 3);

  const blouses = filterRackProducts(products, 'Blouses');
  assert.equal(blouses.length, 1);
  assert.equal(blouses[0].id, '2');
});

test('formatDuration formats seconds to mm:ss', () => {
  assert.equal(formatDuration(45), '0:45');
  assert.equal(formatDuration(125), '2:05');
});
