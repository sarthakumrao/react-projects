import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  decrement,
  increment,
  incrementByAmount,
} from "./features/counterSlice";

const App = () => {
  const dispatch = useDispatch();
  const count = useSelector((state) => state.counter.value);
  const [num, setNum] = useState();
  return (
    <div>
      <h1>{count}</h1>
      <button
        onClick={() => {
          dispatch(increment());
        }}
      >
        Increment
      </button>
      <button
        onClick={() => {
          dispatch(decrement());
        }}
      >
        Decrement
      </button>
      <input
        type="number"
        onChange={(e) => {
          setNum(e.target.value);
        }}
      ></input>
      <button
        onClick={() => {
          dispatch(incrementByAmount(Number(num)));
        }}
      >
        incrementByAmount
      </button>
    </div>
  );
};

export default App;
