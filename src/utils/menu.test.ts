import test from 'node:test';
import assert from 'node:assert/strict';
import { INITIAL_MENU_ITEMS } from '../data/cafeData';
import { applyPriceOverrides, filterMenuItems, formatRupeePrice } from './menu';

test('verified menu items preserve exact indicative prices', () => {
  const expected: Record<string, number> = {
    'Paneer Tikka': 365,
    'Paneer Butter Masala': 395,
    'Fish Curry': 499,
    'Dal Makhani': 350,
    'Filter Coffee': 120,
    'Chilli Chicken': 425,
    'Chilli Paneer': 385,
    'French Fries': 190,
    'Choco Brownie': 129,
  };

  for (const [name, price] of Object.entries(expected)) {
    const item = INITIAL_MENU_ITEMS.find((entry) => entry.name === name);
    assert.ok(item, `Expected menu item ${name} to exist`);
    assert.equal(item.price, price);
  }
});

test('filters by category, dietary preference, and search query', () => {
  const northIndian = filterMenuItems(INITIAL_MENU_ITEMS, 'North Indian', '', 'all');
  assert.equal(northIndian.length, 3);

  const northIndianVeg = filterMenuItems(INITIAL_MENU_ITEMS, 'North Indian', '', 'veg');
  assert.equal(northIndianVeg.length, 2);

  const paneerSearch = filterMenuItems(INITIAL_MENU_ITEMS, 'Desserts', 'Paneer', 'all');
  assert.equal(paneerSearch.length, 3);
});

test('applies editable price overrides and formats rupee amounts', () => {
  const updated = applyPriceOverrides(INITIAL_MENU_ITEMS, {
    'filter-coffee': 140,
  });
  const coffee = updated.find((item) => item.id === 'filter-coffee');
  assert.equal(coffee?.price, 140);
  assert.equal(formatRupeePrice(140), '₹140');
  assert.equal(formatRupeePrice(null), 'See live menu');
});
