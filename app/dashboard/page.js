export const dynamic = 'force-dynamic';
import { revalidatePath } from 'next/cache';
import Customer from '../models/Customer';
import connectDB from '@/connectDB/db';
import Link from 'next/link';
import CustomerSearch from '../CustomerSearch';

export default async function Dashboard() {
  await connectDB();

  const totalPeople = await Customer.find();
  const customerData = totalPeople.map((c) => ({
    _id: c._id.toString(),
    fullName: c.fullName,
  }));
  const totalCustomer = totalPeople.length;
  const totalCapital = totalPeople.reduce((total, Customer) => total + Customer.amount, 0);
  const totalInterest = totalPeople.reduce((total, Customer) => total + (Customer.amount * Customer.interestRate) / 100, 0);

  const fucntionRevalidate = () => {
    revalidatePath('/');
  };

  return (
    <div className="space-y-6 px-2 sm:px-4 py-4 text-slate-100">
      {/* Top Welcome Section */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Dashboard <span className="text-[#d97706] drop-shadow-sm">Summary</span>
          </h1>
          <p className="text-slate-500 text-sm mt-1 font-medium">
            Track your investment portfolio and monthly interest growth.
          </p>
        </div>
      </div>

      {/* Summary Cards Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="bg-[#021d3a] border border-slate-800 rounded-2xl p-5 shadow-md">
          <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">Total Active Capital</p>
          <p className="text-2xl sm:text-3xl font-black text-white mt-2">₹ {totalCapital.toLocaleString()}</p>
        </div>
        <div className="bg-[#021d3a] border border-slate-800 rounded-2xl p-5 shadow-md">
          <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">All Customers</p>
          <p className="text-2xl sm:text-3xl font-black text-[#fbbf24] mt-2">{totalCustomer}</p>
        </div>
        <div className="bg-[#021d3a] border border-slate-800 rounded-2xl p-5 shadow-md sm:col-span-2 lg:col-span-1">
          <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">Monthly Interest Earnings (Profit)</p>
          <p className="text-2xl sm:text-3xl font-black text-emerald-400 mt-2">
            ₹ {totalInterest.toLocaleString()}
          </p>
        </div>
      </div>

      {/* Customers List Section Table */}
      <div className="bg-[#021d3a] border border-slate-800 rounded-2xl shadow-xl overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="text-lg font-bold text-white">
            Active Customers List
          </h2>

          <div className="w-full sm:w-96">
            <CustomerSearch customers={customerData} />
          </div>
        </div>

        <div className="overflow-x-auto max-h-[400px] overflow-y-auto">
          <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 z-10">
              <tr className="bg-slate-900 text-slate-400 text-xs font-bold uppercase tracking-wider border-b border-slate-800">
                <th className="px-4 py-2.5">Name</th>
                <th className="px-4 py-2.5">Amount</th>
                <th className="px-4 py-2.5 text-center">Interest Rate</th>
                <th className="px-4 py-2.5 text-right">Start Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-slate-300 cursor-pointer text-sm">
              {totalPeople.map((c) => (
                <tr
                  key={c._id.toString()}
                  className="hover:bg-slate-900/50 transition-colors"
                >
                  <td className="px-4 py-1 font-semibold text-white">
                    <Link href={`/customer/${c._id}`} className="block w-full">
                      {c.fullName}
                    </Link>
                  </td>
                  <td className="px-4 py-1 font-bold text-slate-100">
                    ₹ {c.amount.toLocaleString()}
                  </td>
                  <td className="px-4 py-1 text-center">
                    <span className="bg-slate-800 text-[#fbbf24] px-2 py-0.5 rounded-md font-bold text-xs">
                      {c.interestRate}% Monthly
                    </span>
                  </td>
                  <td className="px-4 py-1 text-xs text-slate-400 text-right">
                    {c.date.toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
