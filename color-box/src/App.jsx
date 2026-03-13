import { useState, useRef } from "react";
import Box from "./box";

function App() {
  const [boxes, setboxes] = useState(0);
  const [rows, setrows] = useState(0);
  const inputRef = useRef();

  const [colorCount, setColorCount] = useState({});
  const [colorResObj, setColorResObj] = useState({});

  function updateBox() {
    const inputvalue = inputRef.current.value;
    setboxes(parseInt(inputvalue));
    setrows(parseInt(inputvalue));
  }

  function clearBox() {
    setboxes(0);
    setrows(0);
    setColorResObj({});
    setColorCount({});
    inputRef.current.value = "";
  }

  const countBoxColor = (colorName, cellNum) => {
    setColorCount({});
    let colorObj = { ...colorCount };
    colorObj[cellNum] = colorName;
    setColorCount(colorObj);
  };

  const getColorCount = () => {
    let countObj = {};
    setColorResObj({});
    Object.keys(colorCount).forEach((colorCell) => {
      if (countObj[colorCount[colorCell]]) {
        countObj[colorCount[colorCell]] = countObj[colorCount[colorCell]] + 1;
      } else {
        countObj[colorCount[colorCell]] = 1;
      }
    });
    setColorResObj(countObj);
  };

  return (
    <div>
      <input ref={inputRef} type="number" placeholder="number of boxes"></input>
      <button onClick={updateBox}>Submit</button>
      <button onClick={clearBox}>Clear</button>
      {Array.from({ length: rows }).map((_, j) => (
        <div key={j + "j"} style={{ display: "flex" }}>
          {Array.from({ length: boxes }).map((_, i) => (
            <Box key={i} cellNum={i + "j" + j} onBoxClick={countBoxColor} />
          ))}
        </div>
      ))}
      <button onClick={getColorCount}>color count</button>
      <h2>
        {Object.entries(colorResObj)
          .map(([color, count]) => `${color}:${count}`)
          .join(", ")}
      </h2>
    </div>
  );
}

export default App;
