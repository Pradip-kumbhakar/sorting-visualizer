import { sleep } from "../utils/sleep";

export async function insertionSort(array, setArray, colors, setColors, speed) {
  let arr = [...array];
  let col = [...colors];

  for (let i = 1; i < arr.length; i++) {
    let key = arr[i];
    let j = i - 1;
    col[i] = "bg-yellow-400";

    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      col[j] = "bg-red-500";
      setArray([...arr]);
      setColors([...col]);
      await sleep(speed);
      col[j] = "bg-pink-500";
      j--;
    }
    arr[j + 1] = key;
    setArray([...arr]);
    col[i] = "bg-pink-500";
  }
  setColors(Array(arr.length).fill("bg-green-500"));
}
