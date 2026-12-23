/** Compare exact row strings in memory; return counts only for safe test output. */
export function multisetMismatchCounts(actual: string[], expected: string[]) {
  const remaining = new Map<string, number>();
  for (const row of expected) remaining.set(row, (remaining.get(row) || 0) + 1);

  let unexpected = 0;
  for (const row of actual) {
    const count = remaining.get(row) || 0;
    if (count === 0) unexpected++;
    else if (count === 1) remaining.delete(row);
    else remaining.set(row, count - 1);
  }

  let missing = 0;
  for (const count of remaining.values()) missing += count;
  return { missing, unexpected };
}
