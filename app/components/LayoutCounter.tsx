"use client";

import { useState } from "react";

export default function LayoutCounter() {
  const [count, setCount] = useState(0);
  return (
    <div className="demo-cell">
      <span className="small-label">LAYOUT · СОХРАНЕНИЕ СОСТОЯНИЯ</span>
      <div className="counter-row">
        <span>
          Счётчик: <strong>{count}</strong>
        </span>
        <button
          className="secondary-button"
          onClick={() => setCount((value) => value + 1)}
        >
          Увеличить
        </button>
      </div>
    </div>
  );
}
