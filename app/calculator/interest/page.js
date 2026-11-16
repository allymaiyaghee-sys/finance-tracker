
"use client";

import { useState } from "react";

export default function InterestCalculator() {
  const [amount, setAmount] = useState("");
  const [rate, setRate] = useState("");
  const [time, setTime] = useState("");
  const [result, setResult] = useState(null);

  const calculateInterest = () => {
    if (amount === "" || rate === "" || time === "") {
      setResult({ error: "Please enter all details." });
      return;
    }

    const principal = Number(amount);
    const interestRate = Number(rate);
    const years = Number(time);

    if (
      !Number.isFinite(principal) ||
      !Number.isFinite(interestRate) ||
      !Number.isFinite(years) ||
      principal < 0 ||
      interestRate < 0 ||
      years < 0
    ) {
      setResult({ error: "Please enter valid positive values." });
      return;
    }

    const interest = (principal * interestRate * years) / 100;
    const total = principal + interest;

    setResult({ interest, total });
  };

  const clearCalculator = () => {
    setAmount("");
    setRate("");
    setTime("");
    setResult(null);
  };

  const formatMoney = (value) =>
    value.toLocaleString("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    });

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-12">
      <div className="mx-auto max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">

        <div className="bg-[#021d3a] px-6 py-6 text-center">
          <h1 className="text-2xl font-bold text-white">
            Interest Calculator
          </h1>
          <p className="mt-2 text-sm text-orange-300">
            Calculate Simple Interest Easily
          </p>
        </div>

        <div className="space-y-5 p-6">

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#021d3a]">
              Principal Amount (₹)
            </label>
            <input
              type="number"
              min="0"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Enter principal amount"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-orange-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#021d3a]">
              Interest Rate (% per year)
            </label>
            <input
              type="number"
              min="0"
              step="any"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
              placeholder="Example: 12"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-orange-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#021d3a]">
              Time (Years)
            </label>
            <input
              type="number"
              min="0"
              step="any"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              placeholder="Enter time in years"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-orange-500"
            />
          </div>

          <button
            type="button"
            onClick={calculateInterest}
            className="w-full rounded-xl bg-[#f97316] py-3 font-bold text-white transition hover:bg-orange-600"
          >
            Calculate Interest
          </button>

          {result && (
            <div className="rounded-xl border border-orange-300 bg-orange-50 p-4">
              {result.error ? (
                <p className="text-center font-semibold text-red-600">
                  {result.error}
                </p>
              ) : (
                <>
                  <p className="text-sm text-slate-600">Principal Amount</p>
                  <p className="mb-3 font-semibold text-[#021d3a]">
                    {formatMoney(Number(amount))}
                  </p>

                  <p className="text-sm text-slate-600">Total Interest</p>
                  <p className="mb-3 text-xl font-bold text-orange-600">
                    {formatMoney(result.interest)}
                  </p>

                  <div className="border-t border-orange-200 pt-3">
                    <p className="text-sm text-slate-600">Total Amount</p>
                    <p className="text-2xl font-bold text-[#021d3a]">
                      {formatMoney(result.total)}
                    </p>
                  </div>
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
