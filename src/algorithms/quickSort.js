import { sleep } from "../utils/sleep";

async function quickSortHelper(arr, left, right, col, setArray, setColors, speed) {
  if (left >= right) return;

  let pivotIndex = left;
  let pivotValue = arr[right];
  col[right] = "bg-yellow-400";
  setColors([...col]);
  await sleep(speed);

  for (let i = left; i < right; i++) {
    if (arr[i] < pivotValue) {
      [arr[i], arr[pivotIndex]] = [arr[pivotIndex], arr[i]];
      [col[i], col[pivotIndex]] = ["bg-red-500", "bg-red-500"];
      setArray([...arr]);
      setColors([...col]);
      await sleep(speed);
      col[i] = "bg-pink-500";
      col[pivotIndex] = "bg-pink-500";
      pivotIndex++;
    }
  }
  [arr[pivotIndex], arr[right]] = [arr[right], arr[pivotIndex]];
  setArray([...arr]);
  await sleep(speed);

  await quickSortHelper(arr, left, pivotIndex - 1, col, setArray, setColors, speed);
  await quickSortHelper(arr, pivotIndex + 1, right, col, setArray, setColors, speed);
}

export async function quickSort(array, setArray, colors, setColors, speed) {
  let arr = [...array];
  let col = [...colors];
  await quickSortHelper(arr, 0, arr.length - 1, col, setArray, setColors, speed);
  setColors(Array(arr.length).fill("bg-green-500"));
}
