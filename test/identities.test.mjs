import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import I from '../lib.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, '..');
const libSource = readFileSync(path.join(root, 'lib.js'), 'utf8');
const pageSource = readFileSync(path.join(root, 'index.html'), 'utf8');
const near = (got, want, tol) => Math.abs(got - want) <= tol;

test('the pythagorean identity holds at thirty degrees', () => {
  const c = I.check('pythagorean', 30);
  assert.equal(c.holds, true);
  assert.ok(near(c.left, 1, 1e-12));
});

test('it holds at every angle I try, including a negative one', () => {
  [-200, -45, 0, 17, 90, 123.4, 359].forEach((a) => {
    assert.equal(I.check('pythagorean', a).holds, true, 'at ' + a);
  });
});

test('the tangent identity holds wherever the tangent is defined', () => {
  [10, 45, 120, 300].forEach((a) => assert.equal(I.check('onePlusTan', a).holds, true));
});

test('at ninety degrees the tangent is undefined and the page says so', () => {
  const c = I.check('onePlusTan', 90);
  assert.equal(c.undefinedHere, true);
  assert.equal(c.holds, false);
});

test('the quotient identity holds away from the vertical', () => {
  assert.equal(I.check('quotient', 60).holds, true);
  assert.equal(I.check('quotient', 90).undefinedHere, true);
});

test('the sine of sixty is twice sine thirty cosine thirty', () => {
  const d = I.doubleAngle(30);
  assert.ok(near(d.sinDouble, Math.sqrt(3) / 2, 1e-12));
  assert.ok(near(d.twoSinCos, d.sinDouble, 1e-12));
});

test('the three forms of the cosine of the double angle agree', () => {
  [0, 30, 77, 145, 200].forEach((a) => {
    const d = I.doubleAngle(a);
    assert.ok(d.spread < 1e-12, 'at ' + a);
    assert.ok(near(d.cosDouble, Math.cos(2 * a * Math.PI / 180), 1e-12));
  });
});

test('the ratios are the ones the tables give', () => {
  const r = I.ratios(30);
  assert.ok(near(r.sin, 0.5, 1e-12));
  assert.ok(near(r.cos, Math.sqrt(3) / 2, 1e-12));
  assert.ok(near(r.tan, 1 / Math.sqrt(3), 1e-12));
  assert.equal(I.ratios(0).cot, null);
  assert.equal(I.ratios(90).tan, null);
});

test('every refusal carries its Arabic message', () => {
  assert.throws(() => I.check('nope', 30), /المتطابقة لازم تكون من القائمة/);
  assert.throws(() => I.check('pythagorean', NaN), /الزاوية لازم تكون رقم/);
});

test('the four identities are listed in Arabic', () => {
  const names = I.identities().map((i) => i.nameAr);
  assert.equal(names.length, 4);
  assert.ok(names.includes('جا² + جتا² = 1'));
});

test('the library works in a bare context with no module object', () => {
  const sandbox = {};
  vm.createContext(sandbox);
  vm.runInContext(libSource, sandbox);
  assert.ok(sandbox.Identities);
  assert.equal(sandbox.Identities.check('pythagorean', 30).holds, true);
});

test('the page loads the same library and does no trigonometry of its own', () => {
  const tags = pageSource.match(/<script src="lib\.js[^"]*"><\/script>/g) || [];
  assert.equal(tags.length, 1);
  ['Identities.check', 'Identities.doubleAngle', 'Identities.ratios', 'Identities.identities'].forEach((call) => {
    assert.ok(pageSource.includes(call), 'the page must call ' + call);
  });
  assert.ok(!/Math\.sin|Math\.cos|Math\.tan/.test(pageSource), 'the page must not take its own ratios');
});
