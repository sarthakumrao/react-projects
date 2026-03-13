import { useState } from "react";

function Box({ cellNum, onBoxClick }) {
  let COLORS = [
    "lightblue",
    "lightgreen",
    "black",
    "yellow",
    "plum",
    "lightpink",
    "gray",
    "khaki",
    "lavender",
  ];
  const [bgColor, setBgColor] = useState("white");

  const getRanodomColor = () => {
    const randmIndex = Math.floor(Math.random() * COLORS.length);
    setBgColor(COLORS[randmIndex]);
    onBoxClick(COLORS[randmIndex], cellNum);
  };

  return (
    <div
      style={{
        border: "1px solid black",
        margin: 4,
        padding: 8,
        height: "30px",
        width: "30px",
        backgroundColor: bgColor,
        cursor: "pointer",
      }}
      onClick={getRanodomColor}
    ></div>
  );
}

export default Box;
