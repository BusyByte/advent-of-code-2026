export function solve(input) {
  const lines = input.trim().split("\n");
  const numbers = lines.filter(line => line.trim() !== "").map(Number);
  const frequency = new Map();
  for (const num of numbers) {
    if (isNaN(num)) {
      continue;
    } else {
      frequency.set(num, (frequency.get(num) || 0) + 1);
    }
  }
  const sortedMostFeq = Array.from(frequency.entries()).sort(([k1, v1], [k2, v2]) => v2 - v1);
  const threeMostCommon = Iterator.from(sortedMostFeq).take(3).reduce((acc, [num, freq]) => acc * num, 1);
  const sortedLeastFeq = Array.from(frequency.entries()).sort(([k1, v1], [k2, v2]) => v1- v2);
  const threeLeastCommon = Iterator.from(sortedLeastFeq).take(3).reduce((acc, [num, freq]) => acc * num, 1);

  return {
    threeMostCommon,
    threeLeastCommon
  };
}
