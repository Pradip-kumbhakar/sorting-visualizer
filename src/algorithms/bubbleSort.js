import { sleep } from "../utils/sleep";

export async function bubbleSort(array, setArray, colors, setColors, speed) {
  let arr = [...array];
  let col = [...colors];

  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length - i - 1; j++) {
      col[j] = "bg-yellow-400";
      col[j + 1] = "bg-yellow-400";
      setColors([...col]);
      await sleep(speed);

      if (arr[j] > arr[j + 1]) {
        col[j] = "bg-red-500";
        col[j + 1] = "bg-red-500";
        setColors([...col]);
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        setArray([...arr]);
        await sleep(speed);
      }
      col[j] = "bg-pink-500";
      col[j + 1] = "bg-pink-500";
    }
    col[arr.length - i - 1] = "bg-green-500";
  }
  setColors([...col]);
}
