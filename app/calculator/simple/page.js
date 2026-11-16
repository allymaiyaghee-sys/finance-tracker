"use client";

import { useState } from "react";

export default function SimpleCalculator() {
  const [firstNumber, setFirstNumber] = useState("");
  const [secondNumber, setSecondNumber] = useState("");
  const [operator, setOperator] = useState("+");
  const [result, setResult] = useState(null);

  const calculate = () => {
    const a = Number(firstNumber);
    const b = Number(secondNumber);

    if (firstNumber === "" || secondNumber === "") {
      setResult("Please enter both numbers");
      return;
    }

    let answer;

    switch (operator) {
      case "+":
        answer = a + b;
        break;
      case "-":
        answer = a - b;
        break;
      case "*":
        answer = a * b;
        break;
      case "/":
        if (b === 0) {
          setResult("Cannot divide by zero");
          return;
        }
        answer = a / b;
        break;
      default:
        answer = 0;
    }

    setResult(answer);
  };

  const clearCalculator = () => {
    setFirstNumber("");
    setSecondNumber("");
    setOperator("+");
    setResult(null);
  };

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-12">
      <div className="mx-auto max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">

        <div className="bg-[#021d3a] px-6 py-6 text-center">
          <h1 className="text-2xl font-bold text-white">
            Simple Calculator
          </h1>
          <p className="mt-2 text-sm text-orange-300">
            Quick & Easy Calculation
          </p>
        </div>

        <div className="space-y-5 p-6">

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#021d3a]">
              First Number
            </label>
            <input
              type="number"
              value={firstNumber}
              onChange={(e) => setFirstNumber(e.target.value)}
              placeholder="Enter first number"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-orange-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#021d3a]">
              Select Operation
            </label>
            <div className="grid grid-cols-4 gap-2">
              {["+", "-", "*", "/"].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setOperator(item)}
                  className={`rounded-xl border-2 py-3 text-xl font-bold transition ${
                    operator === item
                      ? "border-[#f59e0b] bg-[#f59e0b] text-[#021d3a]"
                      : "border-slate-200 bg-slate-50 text-[#021d3a]"
                  }`}
                >
                  {item === "*" ? "×" : item === "/" ? "÷" : item}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#021d3a]">
              Second Number
            </label>
            <input
              type="number"
              value={secondNumber}
              onChange={(e) => setSecondNumber(e.target.value)}
              placeholder="Enter second number"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-orange-500"
            />
          </div>

          <button
            type="button"
            onClick={calculate}
            className="w-full rounded-xl bg-[#f97316] py-3 font-bold text-white transition hover:bg-orange-600"
          >
            Calculate
          </button>

          {result !== null && (
            <div className="rounded-xl border border-orange-300 bg-orange-50 p-4 text-center">
              <p className="text-sm font-medium text-slate-600">
                Result
              </p>
              <p className="mt-1 break-words text-2xl font-bold text-[#021d3a]">
                {result}
              </p>
            </div>
          )}

          <button
            type="button"
            onClick={clearCalculator}
            className="w-full rounded-xl border border-slate-300 py-3 font-semibold text-[#021d3a] transition hover:bg-slate-100"
          >
            Clear
          </button>

        </div>
      </div>
    </div>
  );
}