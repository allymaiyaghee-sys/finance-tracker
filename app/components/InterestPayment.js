
"use client";

import { useState } from "react";
import { receiveInterestPayment } from "@/app/action/serveraction";

export default function InterestPayment({
  customerId,
  monthlyInterest,
  payments = [],
}) {
  const today = new Date();

  const localDate = `${today.getFullYear()}-${String(
    today.getMonth() + 1
  ).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  const currentMonth = localDate.slice(0, 7);

  const [amount, setAmount] = useState("");
  const [paymentDate, setPaymentDate] = useState(localDate);
  const [month, setMonth] = useState(currentMonth);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const monthPayments = payments.filter((p) => p.month === month);

  const paid = monthPayments.reduce(
    (total, p) => total + Number(p.amount),
    0
  );

  const remaining = Math.max(0, monthlyInterest - paid);

  const status =
    remaining === 0
      ? "Paid"
      : paid > 0
      ? "Partial"
      : "Due";

  const submitPayment = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");

    try {
      const result = await receiveInterestPayment(customerId, {
        amount,
        paymentDate,
        month,
      });

      setMessage(result.message);

      if (result.success) {
        setAmount("");
        window.location.reload();
      }
    } catch {
      setMessage("Payment save nahi hui");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">
      <div className="border-b-4 border-[#d97706] bg-[#021d3a] px-6 py-5">
        <h2 className="text-xl font-bold text-white">
          Interest Payment Management
        </h2>
        <p className="mt-1 text-sm text-slate-400">
          Monthly payment and collection history
        </p>
      </div>

      <div className="p-6">
        <div className="mb-6">
          <label className="mb-2 block text-sm font-bold text-slate-600">
            Select Month
          </label>

          <input
            type="month"
            value={month}
            onChange={(e) => setMonth(e.target.value)}
            className="rounded-lg border border-slate-300 p-3"
          />
        </div>

        <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border bg-slate-50 p-4">
            <p className="text-sm text-slate-500">Monthly Interest</p>
            <p className="mt-2 text-2xl font-black text-[#021d3a]">
              ₹{monthlyInterest.toLocaleString("en-IN")}
            </p>
          </div>

          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
            <p className="text-sm text-slate-500">Amount Received</p>
            <p className="mt-2 text-2xl font-black text-emerald-600">
              ₹{paid.toLocaleString("en-IN")}
            </p>
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
            <p className="text-sm text-slate-500">Remaining Interest</p>
            <p className="mt-2 text-2xl font-black text-amber-600">
              ₹{remaining.toLocaleString("en-IN")}
            </p>
          </div>
        </div>

        <div className="mb-7">
          <span
            className={`inline-flex rounded-full px-4 py-2 text-sm font-bold ${
              status === "Paid"
                ? "bg-emerald-100 text-emerald-700"
                : status === "Partial"
                ? "bg-amber-100 text-amber-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {status}
          </span>
        </div>

        <form onSubmit={submitPayment} className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-bold">
              Payment Amount
            </label>

            <input
              type="number"
              min="0.01"
              step="0.01"
              max={remaining}
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Enter amount"
              required
              className="w-full rounded-lg border p-3"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-bold">
              Payment Date
            </label>

            <input
              type="date"
              value={paymentDate}
              onChange={(e) => setPaymentDate(e.target.value)}
              required
              className="w-full rounded-lg border p-3"
            />
          </div>

          <div className="sm:col-span-2">
            <button
              type="submit"
              disabled={loading || remaining <= 0}
              className="rounded-xl bg-[#021d3a] px-6 py-3 font-bold text-white hover:bg-slate-800 disabled:opacity-50"
            >
              {loading ? "Saving..." : "Receive Payment"}
            </button>
          </div>
        </form>

        {message && (
          <p className="mt-4 text-sm font-semibold text-[#021d3a]">
            {message}
          </p>
        )}

        <div className="mt-9">
          <h3 className="mb-4 text-lg font-bold text-[#021d3a]">
            Payment History
          </h3>

          {monthPayments.length === 0 ? (
            <p className="text-slate-500">No payments for this month.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-100">
                  <tr>
                    <th className="p-3">Payment Date</th>
                    <th className="p-3">Amount</th>
                  </tr>
                </thead>

                <tbody>
                  {[...monthPayments]
                    .sort(
                      (a, b) =>
                        new Date(b.paymentDate) -
                        new Date(a.paymentDate)
                    )
                    .map((payment, index) => (
                      <tr key={index} className="border-b">
                        <td className="p-3">
                          {new Date(
                            payment.paymentDate
                          ).toLocaleDateString("en-IN")}
                        </td>

                        <td className="p-3 font-bold text-emerald-600">
                          ₹{Number(payment.amount).toLocaleString("en-IN")}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
