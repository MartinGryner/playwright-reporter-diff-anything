const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { expect, test } = require('@playwright/test');

test('checkout button stays in the same place', () => {
  expect(readFileSync(join(__dirname, 'actual.png'))).toMatchSnapshot('checkout.png');
});
