import { useState } from "react";

export default function TextSwap() {
  const [txt, setTxt] = useState("Hello");

  return (
    <div className="card">
      <h3>{txt}</h3>
      <button onClick={() => setTxt(txt === "Hello" ? "World" : "Hello")}>
        Swap
      </button>
    </div>
  );
}
