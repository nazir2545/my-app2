import React, { useState } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState("0");

  const handleClick = (value) => {
    if (value === "C") {
      setInput("0");
    } else if (value === "=") {
      try {
        setInput(eval(input).toString());
      } catch {
        setInput("Error");
      }
    } else {
      if (input === "0" && !isNaN(value)) {
        setInput(value);
      } else {
        setInput(input + value);
      }
    }
  };

  const buttons = [
    "7", "8", "9", "/",
    "4", "5", "6", "*",
    "1", "2", "3", "-",
    "C", "0", "=", "+"
  ];

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900">
      <div className="bg-gray-800 p-4 rounded-2xl shadow-lg w-64">
        <div className="bg-gray-200 text-right p-4 rounded mb-4 text-2xl font-mono overflow-x-auto">
          {input}
        </div>
        <div className="grid grid-cols-4 gap-2">
          {buttons.map((btn) => (
            <button
              key={btn}
              onClick={() => handleClick(btn)}
              className={`p-4 text-lg rounded-lg font-bold 
              ${btn === "C"
                ? "bg-red-500 hover:bg-red-600 text-white"
                : btn === "=" || (isNaN(btn) && btn !== "0")
                ? "bg-orange-500 hover:bg-orange-600 text-white"
                : "bg-gray-700 hover:bg-gray-600 text-white"}`}
            >
              {btn}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
