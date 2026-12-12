# Amer Karim · Trigonometric Identities

The identities checked by working both sides out for the angle you give, the six ratios with the undefined ones named, and the double angle in its three forms. In Arabic.

**Live:** https://amerkarim09.github.io/Amer-Karim-Trigonometric-Identities/

## What it does

1. **The check.** Four identities (sin² + cos² = 1, 1 + tan² = sec², 1 + cot² = csc², tan = sin/cos), each worked out on both sides for the chosen angle with the difference printed. At 30 degrees the pythagorean pair is 1 and 1 with a difference of zero, and the page says متطابقة.
2. **The six ratios.** All six for the angle, with tan at 90 and cot at 0 reported as غير معرّف rather than as a huge number, which is the mistake a calculator makes.
3. **The double angle.** sin 2θ against 2 sin θ cos θ, and cos 2θ against its three forms, with the spread between them printed so the rounding can be seen rather than assumed away.

An identity that is not in the list, and an angle that is not a number, are refused in Arabic.

## The library

`lib.js` is a UMD module: the page loads it with a `<script>` tag and the tests import the same file.

```js
Identities.check('pythagorean', 30).holds        // true
Identities.ratios(90).tan                        // null, undefined here
Identities.doubleAngle(30).sinDouble             // 0.866
Identities.doubleAngle(77).spread                // about 1e-16
```

## Tests

```bash
npm test
```

Twelve tests with the built-in `node:test` runner: the pythagorean identity at 30 degrees, it holding at seven angles including negatives, the tangent identity away from the vertical, the undefined cases at 90 and 0 degrees, the quotient identity, sin 60 against 2 sin 30 cos 30, the three cosine forms agreeing at five angles, the ratios matching the tables, two refusals with their Arabic messages, the four identities listed in Arabic, the library in a bare `vm` context, and the page loading that same library without taking its own ratios.

CI runs the suite on Node 18, 20 and 22 on every push.

MIT © Amer Karim
