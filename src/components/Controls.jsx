import React from "react";
import SpeedControl from "./SpeedControl";

export default function Controls({
  generateArray,
  handleUserArray,
  arrayInput,
  setArrayInput,
  algorithm,
  setAlgorithm,
  speed,
  setSpeed,
  isSorting,
  handleSort,
}) {
  return (
    <div className="flex gap-4 mb-6 flex-wrap justify-center">
      <div className="flex gap-2">
        <input
          type="text"
          className="bg-gray-700 px-2 py-1 rounded"
          placeholder="e.g., 50,30,70,90"
          value={arrayInput}
          onChange={(e) => setArrayInput(e.target.value)}
          disabled={isSorting}
        />
        <button
          onClick={handleUserArray}
          className="bg-purple-500 hover:bg-purple-600 px-3 py-1 rounded"
          disabled={isSorting}
        >
          Set Array
        </button>
      </div>

      <button
        className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded"
        onClick={generateArray}
        disabled={isSorting}
      >
        Generate Random Array
      </button>

      <select
        className="bg-gray-700 px-4 py-2 rounded"
        value={algorithm}
        onChange={(e) => setAlgorithm(e.target.value)}
        disabled={isSorting}
      >
        <option value="bubble">Bubble Sort</option>
        <option value="selection">Selection Sort</option>
        <option value="insertion">Insertion Sort</option>
        <option value="quick">Quick Sort</option>
      </select>

      <SpeedControl speed={speed} setSpeed={setSpeed} isSorting={isSorting} />

      <button
        className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded"
        onClick={handleSort}
        disabled={isSorting}
      >
        Sort
      </button>
    </div>
  );
}
