import { sleep } from "../utils/sleep";

export async function selectionSort(array, setArray, colors, setColors, speed) {
  let arr = [...array];
  let col = [...colors];

  for (let i = 0; i < arr.length; i++) {
    let minIdx = i;
    col[minIdx] = "bg-yellow-400";

    for (let j = i + 1; j < arr.length; j++) {
      col[j] = "bg-yellow-400";
      setColors([...col]);
      await sleep(speed);

      if (arr[j] < arr[minIdx]) minIdx = j;
      col[j] = "bg-pink-500";
    }

    if (minIdx !== i) {
      col[i] = "bg-red-500";
      col[minIdx] = "bg-red-500";
      setColors([...col]);
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
      setArray([...arr]);
      await sleep(speed);
    }
    col[i] = "bg-green-500";
  }
  setColors([...col]);
}
