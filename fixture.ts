// Minimal fixture: one type-aware call, one non-type-aware call.

// Type-aware: requires parserServices to resolve `a` as Set<number>.
function setDiff(a: Set<number>, b: Set<number>) {
  return a.difference(b);
}

// Non-type-aware: Object.groupBy is a static call, no type info needed.
const grouped = Object.groupBy([1, 2, 3], (n: number) =>
  n % 2 === 0 ? "even" : "odd",
);

export { setDiff, grouped };
