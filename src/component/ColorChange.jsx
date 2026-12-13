import { useState } from "react";

function ColorChange() {
  const [backgroundColor, setBackgroundColor] = useState("white");

  return (
    <div
      style={{
        backgroundColor,
        minHeight: "180px",
        padding: "24px",
        textAlign: "center",
        
      }}

    >

      <h2>Choose a background color</h2>

      <button onClick={() => setBackgroundColor("black")}>Black</button>{""}
      <button onClick={() => setBackgroundColor("red")}>Red</button>{" "}
      <button onClick={() => setBackgroundColor("yellow")}>Yellow</button>
      <button onClick={() => setBackgroundColor("blue")}>Blue</button>



    </div>
  );
}

export default ColorChange;