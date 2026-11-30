import { useState } from "react";
export default function Counter() {
  const [count, setCount] = useState(0);
  // TODO 1: реализуйте увеличение до 10
  const increase = () => {};
  // TODO 2: реализуйте уменьшение не ниже 0
  const decrease = () => {};
  // TODO 3: реализуйте сброс
  const reset = () => {};
  return (
    <section className="panel" style={{ maxWidth: 600 }}>
      <h2>Счётчик</h2>
      <div className="counter" aria-live="polite">
        {count}
      </div>
      <div className="toolbar">
        {/* TODO 4: добавьте disabled при границах */}
        <button onClick={decrease}>−1</button>
        <button onClick={increase}>+1</button>
        <button className="secondary" onClick={reset}>
          Сброс
        </button>
      </div>
      {/* TODO 5: покажите сообщение при достижении 10 */}
      <p className="status">Допустимый диапазон: 0–10</p>
    </section>
  );
}
