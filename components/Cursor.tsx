"use client";

import React from "react";

interface CursorProps {
  color: string;
  x: number;
  y: number;
  name: string;
}

const Cursor = React.memo(({ color, x, y, name }: CursorProps) => {
  return (
    <div
      className="absolute pointer-events-none transition-transform duration-75"
      style={{
        transform: `translate(${x}px, ${y}px)`,
        zIndex: 100,
      }}
    >
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-sm"
      >
        <path
          d="M5.65376 12.3673H5.46026L5.31717 12.4976L0.500002 16.8829L0.500002 1.19841L11.7841 12.3673H5.65376Z"
          fill={color}
          stroke="white"
        />
      </svg>
      <div
        className="absolute left-4 top-4 px-1.5 py-0.5 rounded text-[10px] font-bold text-white whitespace-nowrap shadow-sm"
        style={{ backgroundColor: color }}
      >
        {name}
      </div>
    </div>
  );
}, (prev, next) => prev.x === next.x && prev.y === next.y && prev.color === next.color && prev.name === next.name);

Cursor.displayName = "Cursor";

export default Cursor;
