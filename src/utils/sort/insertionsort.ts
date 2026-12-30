export default function* insertionSort(arr: number[]) {
  const length = arr.length;

  for (let i = 1; i < length; i++) {
    let j = i;
    // Yield initial pivot without swap
    yield { arr: [...arr], pivot: i + 1, idx: -1, idx2: -1 };

    while (j > 0) {
      // Yield comparison: idx2 = j, idx = j - 1, pivot stays i
      yield { arr: [...arr], pivot: i + 1, idx2: j, idx: j - 1 };

      if (arr[j - 1] <= arr[j]) break;

      // Yield the swap before applying it, so the bars animate into place
      yield { arr: [...arr], pivot: i + 1, idx2: j, idx: j - 1, swapped: true };
      [arr[j], arr[j - 1]] = [arr[j - 1], arr[j]];

      j--;
    }
  }

  // Final state, no pivot or swaps
  return { arr: [...arr], pivot: -1, idx: -1, idx2: -1 };
}
