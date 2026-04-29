import React, { useState } from 'react';
import { create, all } from 'mathjs';
import './Calculator.css';

const math = create(all);

const ScientificCalculator = () => {
  const [display, setDisplay] = useState("");
  const [result, setResult] = useState("");
  const [isDegree, setIsDegree] = useState(true);

  const handleClick = (value) => {
    setDisplay((prev) => prev + value);
  };

  const clearDisplay = () => {
    setDisplay("");
    setResult("");
  };

  const calculate = () => {
    try {
      // Configuration for trigonometry units
      const config = { precision: 14, predictable: false };
      const scope = isDegree ? { deg: true } : { deg: false };
      
      // Evaluate the expression using mathjs
      let finalResult = math.evaluate(display);
      
      // Format long decimals
      setResult(math.format(finalResult, { precision: 10 }));
    } catch (error) {
      setResult("Error");
    }
  };

  const backspace = () => {
    setDisplay(display.slice(0, -1));
  };

  return (
    <div className="calc-container">
      <div className="screen">
        <div className="input-line">{display || "0"}</div>
        <div className="result-line">{result}</div>
      </div>

      <div className="controls">
        <button onClick={() => setIsDegree(!isDegree)}>
          {isDegree ? "DEG" : "RAD"}
        </button>
        <button className="btn-spec" onClick={clearDisplay}>AC</button>
        <button className="btn-spec" onClick={backspace}>DEL</button>
        <button onClick={() => handleClick('/')}>÷</button>

        <button onClick={() => handleClick('sin(')}>sin</button>
        <button onClick={() => handleClick('7')}>7</button>
        <button onClick={() => handleClick('8')}>8</button>
        <button onClick={() => handleClick('9')}>9</button>
        <button onClick={() => handleClick('*')}>×</button>

        <button onClick={() => handleClick('cos(')}>cos</button>
        <button onClick={() => handleClick('4')}>4</button>
        <button onClick={() => handleClick('5')}>5</button>
        <button onClick={() => handleClick('6')}>6</button>
        <button onClick={() => handleClick('-')}>-</button>

        <button onClick={() => handleClick('log10(')}>log</button>
        <button onClick={() => handleClick('1')}>1</button>
        <button onClick={() => handleClick('2')}>2</button>
        <button onClick={() => handleClick('3')}>3</button>
        <button onClick={() => handleClick('+')}>+</button>

        <button onClick={() => handleClick('sqrt(')}>√</button>
        <button onClick={() => handleClick('0')}>0</button>
        <button onClick={() => handleClick('.')}>.</button>
        <button onClick={() => handleClick('^')}>^</button>
        <button className="btn-equal" onClick={calculate}>=</button>
      </div>
    </div>
  );
};

export default ScientificCalculator;