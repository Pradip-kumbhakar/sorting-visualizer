import React from "react";
export default function SpeedControl({ speed, setSpeed, isSorting }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <label className="text-sm font-medium">
        Speed: <span className="font-bold">{speed} ms</span>
      </label>
      <input
        type="range"
        min="10"
        max="500"
        value={speed}
        onChange={(e) => setSpeed(Number(e.target.value))}
        disabled={isSorting}
        className="w-48 h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-green-500"
      />
    </div>
  );
}
