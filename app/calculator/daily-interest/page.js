
"use client";

import { useState } from "react";

export default function DailyInterestCalculator() {
  const [principal, setPrincipal] = useState("");
  const [rate, setRate] = useState("");
  const [days, setDays] = useState("");
  const [result, setResult] = useState(null);

  const calculateInterest = () => {
    const p = Number(principal);
    const r = Number(rate);
    const d = Number(days);

    if (!principal || !rate || !days || p <= 0 || r < 0 || d <= 0) {
      alert("Please enter valid values!");
      return;
    }

    const dailyInterest = (p * r) / (365 * 100);
    const totalInterest = dailyInterest * d;
    const totalAmount = p + totalInterest;

    setResult({
      dailyInterest,
      totalInterest,
      totalAmount,
    });
  };

  const clearCalculator = () => {
    setPrincipal("");
    setRate("");
    setDays("");
    setResult(null);
  };

  const formatAmount = (amount) =>
    amount.toLocaleString("en-IN", {
      maximumFractionDigits: 2,
      minimumFractionDigits: 2,
    });

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">

      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200">

        {/* Header */}
        <div className="bg-[#021d3a] p-6 text-center">
          <h1 className="text-2xl font-bold text-white">
            Daily Interest Calculator
          </h1>
          <p className="text-orange-300 text-sm mt-2">
            Calculate your daily interest easily
          </p>
        </div>

        <div className="p-6 space-y-5">

          {/* Principal */}
          <div>
            <label className="block text-sm font-semibold text-[#021d3a] mb-2">
              Principal Amount (₹)
            </label>
            <input
              type="number"
              placeholder="Enter principal amount"
              value={principal}
              onChange={(e) => setPrincipal(e.target.value)}
              className="w-full p-3 border border-slate-300 rounded-xl outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
            />
          </div>

          {/* Rate */}
          <div>
            <label className="block text-sm font-semibold text-[#021d3a] mb-2">
              Annual Interest Rate (%)
            </label>
            <input
              type="number"
              placeholder="Enter interest rate"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
              className="w-full p-3 border border-slate-300 rounded-xl outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
            />
          </div>

          {/* Days */}
          <div>
            <label className="block text-sm font-semibold text-[#021d3a] mb-2">
              Number of Days
            </label>
            <input
              type="number"
              placeholder="Enter number of days"
              value={days}
              onChange={(e) => setDays(e.target.value)}
              className="w-full p-3 border border-slate-300 rounded-xl outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-2">
            <button
              onClick={calculateInterest}
              className="flex-1 bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-xl transition"
            >
              Calculate
            </button>

            <button
              onClick={clearCalculator}
              className="flex-1 bg-[#021d3a] hover:bg-slate-800 text-white font-semibold py-3 rounded-xl transition"
            >
              Clear
            </button>
          </div>

          {/* Result */}
          {result && (
            <div className="bg-orange-50 border border-orange-200 rounded-xl p-5 space-y-4">

              <h2 className="text-lg font-bold text-[#021d3a] text-center">
                Interest Calculation Result
              </h2>

              <div className="flex justify-between gap-2 text-sm">
                <span className="text-slate-600">Daily Interest</span>
                <span className="font-bold text-[#021d3a]">
                  ₹{formatAmount(result.dailyInterest)}
                </span>
              </div>

              <div className="flex justify-between gap-2 text-sm">
                <span className="text-slate-600">Total Interest</span>
                <span className="font-bold text-orange-600">
                  ₹{formatAmount(result.totalInterest)}
                </span>
              </div>

              <div className="border-t border-orange-200 pt-3 flex justify-between gap-2">
                <span className="font-bold text-[#021d3a]">
                  Total Amount
                </span>
                <span className="font-bold text-lg text-[#021d3a]">
                  ₹{formatAmount(result.totalAmount)}
                </span>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
}
