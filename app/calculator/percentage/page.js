
"use client";

import { useState } from "react";

export default function PercentageCalculator() {
  const [mode, setMode] = useState("of");
  const [first, setFirst] = useState("");
  const [second, setSecond] = useState("");
  const [result, setResult] = useState(null);

  const calculate = () => {
    if (first === "" || second === "") {
      setResult({ error: "Please enter both values." });
      return;
    }

    const a = Number(first);
    const b = Number(second);

    if (!Number.isFinite(a) || !Number.isFinite(b)) {
      setResult({ error: "Please enter valid numbers." });
      return;
    }

    let answer;

    if (mode === "of") {
      answer = (a * b) / 100;
    } else if (mode === "is") {
      if (b === 0) {
        setResult({ error: "Second number cannot be zero." });
        return;
      }
      answer = (a / b) * 100;
    } else {
      if (a === 0) {
        setResult({ error: "Original value cannot be zero." });
        return;
      }
      answer = ((b - a) / a) * 100;
    }

    setResult({ answer });
  };

  const clearCalculator = () => {
    setFirst("");
    setSecond("");
    setResult(null);
  };

  const formatNumber = (value) =>
    value.toLocaleString("en-IN", {
      maximumFractionDigits: 4,
    });

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-12">
      <div className="mx-auto max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">

        <div className="bg-[#021d3a] px-6 py-6 text-center">
          <h1 className="text-2xl font-bold text-white">
            Percentage Calculator
          </h1>
          <p className="mt-2 text-sm text-orange-300">
            Calculate Percentage Easily
          </p>
        </div>

        <div className="space-y-5 p-6">

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#021d3a]">
              Select Calculation
            </label>

            <select
              value={mode}
              onChange={(e) => {
                setMode(e.target.value);
                setResult(null);
              }}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-[#021d3a] outline-none focus:border-orange-500"
            >
              <option value="of">What is X% of Y?</option>
              <option value="is">X is what percentage of Y?</option>
              <option value="change">Percentage Increase / Decrease</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#021d3a]">
              {mode === "change" ? "Original Value" : mode === "is" ? "First Number (X)" : "Percentage (X)"}
            </label>

            <input
              type="number"
              value={first}
              onChange={(e) => setFirst(e.target.value)}
              placeholder="Enter first value"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-orange-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#021d3a]">
              {mode === "change" ? "New Value" : mode === "is" ? "Second Number (Y)" : "Number (Y)"}
            </label>

            <input
              type="number"
              value={second}
              onChange={(e) => setSecond(e.target.value)}
              placeholder="Enter second value"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-orange-500"
            />
          </div>

          <button
            type="button"
            onClick={calculate}
            className="w-full rounded-xl bg-[#f97316] py-3 font-bold text-white transition hover:bg-orange-600"
          >
            Calculate Percentage
          </button>

          {result && (
            <div className="rounded-xl border border-orange-300 bg-orange-50 p-4 text-center">
              {result.error ? (
                <p className="font-semibold text-red-600">
                  {result.error}
                </p>
              ) : (
                <>
                  <p className="text-sm font-medium text-slate-600">
                    Your Result
                  </p>
                  <p className="mt-1 break-words text-3xl font-bold text-[#021d3a]">
                    {formatNumber(result.answer)}
                    {mode !== "of" ? "%" : ""}
                  </p>
                  {mode === "change" && (
                    <p className="mt-2 text-sm font-semibold text-orange-600">
                      {result.answer > 0
                        ? "Percentage Increase"
                        : result.answer < 0
                        ? "Percentage Decrease"
                        : "No Change"}
                    </p>
                  )}
                </>
              )}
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
