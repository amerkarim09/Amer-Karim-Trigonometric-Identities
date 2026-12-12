/*
 * Trigonometric identities, checked by working both sides out for the angle you give.
 * Every number on the page comes from this file, and the tests run this file.
 * Amer Karim - MIT
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.Identities = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var TOL = 1e-9;

  function fail(message) { throw new Error(message); }

  function degrees(value) {
    var d = Number(value);
    if (!isFinite(d)) fail('الزاوية لازم تكون رقم');
    return d;
  }

  function rad(d) { return d * Math.PI / 180; }

  /* The six ratios, with the two that blow up reported as null rather than as a huge number. */
  function ratios(angleDeg) {
    var d = degrees(angleDeg);
    var s = Math.sin(rad(d));
    var c = Math.cos(rad(d));
    /* A quarter turn should give exactly zero, not 6.1e-17 left over from the radians conversion. */
    if (Math.abs(s) < 1e-12) s = 0;
    if (Math.abs(c) < 1e-12) c = 0;
    var cosZero = c === 0;
    var sinZero = s === 0;
    return {
      sin: s,
      cos: c,
      tan: cosZero ? null : s / c,
      cot: sinZero ? null : c / s,
      sec: cosZero ? null : 1 / c,
      csc: sinZero ? null : 1 / s
    };
  }

  var IDENTITIES = {
    pythagorean: { nameAr: 'جا² + جتا² = 1', left: function (t) { return t.sin * t.sin + t.cos * t.cos; }, right: function () { return 1; } },
    onePlusTan: { nameAr: '1 + ظا² = قا²', left: function (t) { return t.tan === null ? null : 1 + t.tan * t.tan; }, right: function (t) { return t.sec === null ? null : t.sec * t.sec; } },
    onePlusCot: { nameAr: '1 + ظتا² = قتا²', left: function (t) { return t.cot === null ? null : 1 + t.cot * t.cot; }, right: function (t) { return t.csc === null ? null : t.csc * t.csc; } },
    quotient: { nameAr: 'ظا = جا ÷ جتا', left: function (t) { return t.tan; }, right: function (t) { return t.cos === 0 ? null : t.sin / t.cos; } }
  };

  function list() {
    return Object.keys(IDENTITIES).map(function (k) { return { key: k, nameAr: IDENTITIES[k].nameAr }; });
  }

  /* Both sides, and whether they agree to within rounding. */
  function check(key, angleDeg) {
    var id = IDENTITIES[key];
    if (!id) fail('المتطابقة لازم تكون من القائمة');
    var t = ratios(angleDeg);
    var left = id.left(t);
    var right = id.right(t);
    if (left === null || right === null) {
      return { nameAr: id.nameAr, left: null, right: null, difference: null, holds: false, undefinedHere: true };
    }
    return {
      nameAr: id.nameAr,
      left: left,
      right: right,
      difference: Math.abs(left - right),
      holds: Math.abs(left - right) < TOL,
      undefinedHere: false
    };
  }

  /* The double angle, and the three forms of the cosine of it, which must all agree. */
  function doubleAngle(angleDeg) {
    var d = degrees(angleDeg);
    var s = Math.sin(rad(d));
    var c = Math.cos(rad(d));
    var cosDouble = Math.cos(rad(2 * d));
    return {
      sinDouble: Math.sin(rad(2 * d)),
      twoSinCos: 2 * s * c,
      cosDouble: cosDouble,
      formOne: c * c - s * s,
      formTwo: 1 - 2 * s * s,
      formThree: 2 * c * c - 1,
      spread: Math.max(Math.abs(cosDouble - (c * c - s * s)), Math.abs(cosDouble - (1 - 2 * s * s)), Math.abs(cosDouble - (2 * c * c - 1)))
    };
  }

  return { TOL: TOL, ratios: ratios, identities: list, check: check, doubleAngle: doubleAngle };
});
