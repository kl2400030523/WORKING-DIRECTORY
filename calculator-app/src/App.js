// App.js
import React, { useState } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState("0");
  const [result, setResult] = useState(0);

  // Add input to result
  const handleAdd = () => {
    const num = parseFloat(input);
    setResult((prev) => prev + num);
  };

  // Subtract input from result
  const handleSubtract = () => {
    const num = parseFloat(input);
    setResult((prev) => prev - num);
  };

  // Multiply result by input
  const handleMultiply = () => {
    const num = parseFloat(input);
    setResult((prev) => prev * num);
  };

  // Divide result by input
  const handleDivide = () => {
    const num = parseFloat(input);
    if (num !== 0) {
      setResult((prev) => prev / num);
    } else {
      alert("Cannot divide by zero");
    }
  };

  // Reset input only
  const resetInput = () => {
    setInput("0");
  };

  // Reset result only
  const resetResult = () => {
    setResult(0);
  };

  return (
    <div className="calculator">
      <h1>React Calculator</h1>
      <div className="display">
        <div className="result">Result: {result}</div>
        <input
          type="number"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
      </div>
      <div className="buttons">
        <button onClick={handleAdd}>Add</button>
        <button onClick={handleSubtract}>Subtract</button>
        <button onClick={handleMultiply}>Multiply</button>
        <button onClick={handleDivide}>Divide</button>
        <button onClick={resetInput}>Reset Input</button>
        <button onClick={resetResult}>Reset Result</button>
      </div>
    </div>
  );
}

export default App;
