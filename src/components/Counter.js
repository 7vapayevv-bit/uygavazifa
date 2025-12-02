import { useState } from "react";

export default function Counter() {
  const [c, setC] = useState(0);
  return (
    <div className="card">
      <h3>Counter: {c}</h3>
      <button onClick={() => setC(c + 1)}>+</button>
      <button onClick={() => setC(c - 1)}>-</button>
    </div>
  );
}
