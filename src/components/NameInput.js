import { useState } from "react";

export default function NameInput() {
  const [name, setName] = useState("");
  const [greet, setGreet] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setGreet(name);
  }

  return (
    <div className="card">
      <h3>Ism kiriting</h3>
      <form onSubmit={handleSubmit}>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ismingiz"
        />
        <button type="submit">Salom ayt</button>
      </form>
      <p>{greet ? `Salom, ${greet}!` : "(ismi yo'q)"}</p>
    </div>
  );
}
    