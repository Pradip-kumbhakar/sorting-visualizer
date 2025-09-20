import React from "react";
export default function ArrayBars({ array, colors }) {
  return (
    <div className="flex items-end gap-1 h-64 w-full justify-center">
      {array.map((value, idx) => (
        <div
          key={idx}
          style={{ height: `${value}px` }}
          className={`w-4 ${colors[idx]} rounded-t`}
        ></div>
      ))}
    </div>
  );
}
