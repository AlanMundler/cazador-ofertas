import test from 'node:test';
import assert from 'node:assert/strict';

import { isExcludedProduct } from '../../src/core/filters.js';
import { rankByPlatform } from '../../src/core/rank.js';

const product = (name, overrides = {}) => ({
  platform: 'PedidosYa',
  storeId: 's1',
  storeName: 'Jumbo',
  storeKind: 'super',
  productId: name,
  name,
  price: 1000,
  discount: 60,
  available: true,
  deliverability: 'verified',
  url: 'https://x',
  ...overrides,
});

test('excluye jugos en polvo e instantáneos', () => {
  const names = [
    'Jugo en Polvo Classic Sabor Manzana Carrefour',
    'Jugo En Polvo Tang Naranja 15 g',
    'Jugo instantáneo Arcor',
    'Bebida instantánea sabor limón',
    'Polvo para preparar jugo de naranja',
    'Saborizante en polvo para agua',
    'Refresco en polvo sabor pomelo',
  ];
  for (const name of names) assert.equal(isExcludedProduct(product(name)), true, name);
});

test('no excluye jugos líquidos ni otros productos', () => {
  const names = [
    'Jugo Baggio Multifruta 1 L',
    'Jugo Cepita del Valle 1.5 L',
    'Gaseosa Pepsi Black 2 L',
    'Leche en polvo La Serenísima 400 g',
    'Yerba Mate Cruz de Malta 500 g',
    'Gelatina en polvo Godet 40 g',
  ];
  for (const name of names) assert.equal(isExcludedProduct(product(name)), false, name);
});

test('rankByPlatform descarta los excluidos y lo reporta', () => {
  const items = [
    product('Jugo en Polvo Tang Naranja'),
    product('Jugo Baggio Multifruta 1 L'),
  ];
  const { byPlatform, rejected } = rankByPlatform(items, { minDiscount: 50 });
  assert.equal(byPlatform.PedidosYa.topDiscount.length, 1);
  assert.equal(byPlatform.PedidosYa.topDiscount[0].name, 'Jugo Baggio Multifruta 1 L');
  assert.ok(rejected.some(entry => entry.reason === 'excluded_product' && entry.count === 1));
});
