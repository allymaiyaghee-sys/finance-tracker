
"use client";

import { useState } from "react";

export default function LoanCalculator() {
  const [amount, setAmount] = useState("");
  const [rate, setRate] = useState("");
  const [years, setYears] = useState("");
  const [result, setResult] = useState(null);

  const formatMoney = (value) =>
    value.toLocaleString("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    });

  const calculateEMI = () => {
    if (amount === "" || rate === "" || years === "") {
      setResult({ error: "Please enter all details." });
      return;
    }

    const principal = Number(amount);
    const annualRate = Number(rate);
    const duration = Number(years);

    if (
      !Number.isFinite(principal) ||
      !Number.isFinite(annualRate) ||
      !Number.isFinite(duration) ||
      principal <= 0 ||
      annualRate < 0 ||
      duration <= 0
    ) {
      setResult({ error: "Please enter valid values. Loan amount and duration must be greater than zero." });
      return;
    }

    const months = duration * 12;
    const monthlyRate = annualRate / 12 / 100;

    let emi;

    if (monthlyRate === 0) {
      emi = principal / months;
    } else {
      const factor = Math.pow(1 + monthlyRate, months);
      emi = (principal * monthlyRate * factor) / (factor - 1);
    }

    const totalPayment = emi * months;
    const totalInterest = totalPayment - principal;

    setResult({
      emi,
      totalPayment,
      totalInterest,
      months,
    });
  };

  const clearCalculator = () => {
    setAmount("");
    setRate("");
    setYears("");
    setResult(null);
  };

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-12">
      <div className="mx-auto max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">

        <div className="bg-[#021d3a] px-6 py-6 text-center">
          <h1 className="text-2xl font-bold text-white">
            Loan Calculator
          </h1>
          <p className="mt-2 text-sm text-orange-300">
            Calculate Your Monthly EMI
          </p>
        </div>

        <div className="space-y-5 p-6">

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#021d3a]">
              Loan Amount (₹)
            </label>
            <input
              type="number"
              min="1"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Enter loan amount"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-orange-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#021d3a]">
              Annual Interest Rate (%)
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
              Loan Duration (Years)
            </label>
            <input
              type="number"
              min="0.01"
              step="any"
              value={years}
              onChange={(e) => setYears(e.target.value)}
              placeholder="Enter duration in years"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-orange-500"
            />
          </div>

          <button
            type="button"
            onClick={calculateEMI}
            className="w-full rounded-xl bg-[#f97316] py-3 font-bold text-white transition hover:bg-orange-600"
          >
            Calculate EMI
          </button>

          {result && (
            <div className="rounded-xl border border-orange-300 bg-orange-50 p-4">
              {result.error ? (
                <p className="text-center font-semibold text-red-600">
                  {result.error}
                </p>
              ) : (
                <>
                  <p className="text-sm text-slate-600">Monthly EMI</p>
                  <p className="mb-4 text-2xl font-bold text-orange-600">
                    {formatMoney(result.emi)}
                  </p>

                  <div className="space-y-3 border-t border-orange-200 pt-3">
                    <div>
                      <p className="text-sm text-slate-600">Loan Amount</p>
                      <p className="font-semibold text-[#021d3a]">
                        {formatMoney(Number(amount))}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm text-slate-600">Total Interest</p>
                      <p className="font-semibold text-[#021d3a]">
                        {formatMoney(result.totalInterest)}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm text-slate-600">Total Payment</p>
                      <p className="text-xl font-bold text-[#021d3a]">
                        {formatMoney(result.totalPayment)}
                      </p>
                    </div>

                    <p className="text-xs text-slate-500">
                      Total duration: {result.months} months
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

