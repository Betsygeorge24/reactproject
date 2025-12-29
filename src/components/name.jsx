import { useState } from "react";

function Name() {
  const [name, setName] = useState("");

  return (
    <div>
      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <h2>Hello, {name} have a nice day</h2>
    </div>
  );
}

export default Name;
