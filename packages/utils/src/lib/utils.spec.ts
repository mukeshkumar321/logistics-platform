import { groupBy, interpolate, isDefined, kebabToPascal } from './utils';

describe('interpolate', () => {
  it('fills placeholders', () => {
    expect(interpolate('© {year} Acme', { year: 2027 })).toBe('© 2027 Acme');
  });
  it('keeps unknown placeholders and handles repeats', () => {
    expect(interpolate('{a} {b} {a}', { a: 'x' })).toBe('x {b} x');
  });
});

describe('helpers', () => {
  it('kebabToPascal', () =>
    expect(kebabToPascal('operations-fleet')).toBe('OperationsFleet'));
  it('isDefined', () =>
    expect([0, null, undefined, ''].filter(isDefined)).toEqual([0, '']));
  it('groupBy', () =>
    expect(groupBy([1, 2, 3, 4], (n) => (n % 2 ? 'odd' : 'even'))).toEqual({
      odd: [1, 3],
      even: [2, 4],
    }));
});
