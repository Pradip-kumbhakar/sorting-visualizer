import React, { useState, useEffect } from "react";
import { bubbleSort } from "./algorithms/bubbleSort";
import { selectionSort } from "./algorithms/selectionSort";
import { insertionSort } from "./algorithms/insertionSort";
import { quickSort } from "./algorithms/quickSort";

import Controls from "./components/Controls";
import ArrayBars from "./components/ArrayBars";

export default function App() {
  const [array, setArray] = useState([]);
  const [isSorting, setIsSorting] = useState(false);
  const [speed, setSpeed] = useState(100);
  const [algorithm, setAlgorithm] = useState("bubble");
  const [colors, setColors] = useState([]);
  const [arrayInput, setArrayInput] = useState("");

  const generateArray = () => {
    if (isSorting) return;
    const newArray = Array.from(
      { length: 30 },
      () => Math.floor(Math.random() * 200) + 20
    );
    setArray(newArray);
    setColors(Array(newArray.length).fill("bg-pink-500"));
  };

  const handleUserArray = () => {
    if (isSorting) return;
    const nums = arrayInput
      .split(",")
      .map((n) => parseInt(n.trim(), 10))
      .filter((n) => !isNaN(n) && n > 0);
    if (nums.length === 0) {
      alert("Please enter valid comma-separated numbers");
      return;
    }
    setArray([...nums]);
    setColors(Array(nums.length).fill("bg-pink-500"));
  };

  const handleSort = async () => {
    setIsSorting(true);
    if (algorithm === "bubble")
      await bubbleSort(array, setArray, colors, setColors, speed);
    if (algorithm === "selection")
      await selectionSort(array, setArray, colors, setColors, speed);
    if (algorithm === "insertion")
      await insertionSort(array, setArray, colors, setColors, speed);
    if (algorithm === "quick")
      await quickSort(array, setArray, colors, setColors, speed);
    setIsSorting(false);
  };

  useEffect(() => {
    generateArray();
  }, []);

  return (
    <div className="flex flex-col items-center min-h-screen bg-gray-900 text-white p-4">
      <h1 className="text-3xl font-bold mb-6">Sorting Visualizer</h1>
      <Controls
        generateArray={generateArray}
        handleUserArray={handleUserArray}
        arrayInput={arrayInput}
        setArrayInput={setArrayInput}
        algorithm={algorithm}
        setAlgorithm={setAlgorithm}
        speed={speed}
        setSpeed={setSpeed}
        isSorting={isSorting}
        handleSort={handleSort}
      />
      <ArrayBars array={array} colors={colors} />
    </div>
  );
}
