import Customer from "@/app/models/Customer";
import connectDB from "@/connectDB/db";
import Link from "next/link";

export default async function CustomerDetails({ params }) {
    await connectDB();

    const { id } = await params;

    const customer = await Customer.findById(id);


    return (
        <div className="min-h-screen bg-slate-50 px-4 sm:px-6 lg:px-8 py-8">
            <div className="max-w-6xl mx-auto">

                {/* Header */}
                <div className="mb-8">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div>
                            <p className="text-sm font-bold uppercase tracking-wider text-[#d97706]">
                                Customer Profile
                            </p>

                            <h1 className="text-3xl sm:text-4xl font-black text-[#021d3a] mt-1">
                                Customer <span className="text-[#d97706]">Details</span>
                            </h1>

                            <p className="text-slate-500 mt-2">
                                Complete information and financial details
                            </p>
                        </div>

                        <div className="bg-white border border-slate-200 rounded-xl px-5 py-3 shadow-sm">
                            <p className="text-xs text-slate-400 font-bold uppercase">
                                Customer
                            </p>
                            <p className="text-[#021d3a] font-bold mt-1">
                                {customer.fullName}
                            </p>
                        </div>
                    </div>
                </div>


                {/* Personal Information */}
                <div className="bg-white border border-slate-200 rounded-2xl shadow-lg overflow-hidden mb-7">

                    <div className="bg-[#021d3a] px-6 py-5 border-b-4 border-[#d97706]">
                        <h2 className="text-xl font-bold text-white">
                            Personal Information
                        </h2>
                        <p className="text-slate-400 text-sm mt-1">
                            Customer identity and contact information
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-6">

                        {/* Full Name */}
                        <div className="border border-slate-200 rounded-xl p-4 bg-slate-50 hover:border-[#d97706] transition">
                            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                                Full Name
                            </p>
                            <p className="text-[#021d3a] font-bold text-lg mt-2">
                                {customer.fullName}
                            </p>
                        </div>

                        {/* Date */}
                        <div className="border border-slate-200 rounded-xl p-4 bg-slate-50 hover:border-[#d97706] transition">
                            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                                Start Date
                            </p>
                            <p className="text-[#021d3a] font-bold text-lg mt-2">
                                {customer.date.toLocaleDateString()}
                            </p>
                        </div>

                        {/* Mobile */}
                        <div className="border border-slate-200 rounded-xl p-4 bg-slate-50 hover:border-[#d97706] transition">
                            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                                Customer Mobile
                            </p>
                            <p className="text-[#021d3a] font-bold text-lg mt-2">
                                {customer.mobile}
                            </p>
                        </div>

                        {/* Father Mother */}
                        <div className="border border-slate-200 rounded-xl p-4 bg-slate-50 hover:border-[#d97706] transition">
                            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                                Father / Mother Mobile
                            </p>
                            <p className="text-[#021d3a] font-bold text-lg mt-2">
                                {customer.fatherMotherMobile}
                            </p>
                        </div>

                        {/* Relative */}
                        <div className="border border-slate-200 rounded-xl p-4 bg-slate-50 hover:border-[#d97706] transition">
                            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                                Relative / Friend Mobile
                            </p>
                            <p className="text-[#021d3a] font-bold text-lg mt-2">
                                {customer.relativeMobile}
                            </p>
                        </div>

                        {/* Aadhaar */}
                        <div className="border border-slate-200 rounded-xl p-4 bg-slate-50 hover:border-[#d97706] transition">
                            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                                Aadhaar Number
                            </p>
                            <p className="text-[#021d3a] font-bold text-lg mt-2">
                                {customer.aadhaar}
                            </p>
                        </div>

                        {/* PAN */}
                        <div className="border border-slate-200 rounded-xl p-4 bg-slate-50 hover:border-[#d97706] transition">
                            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                                PAN Number
                            </p>
                            <p className="text-[#021d3a] font-bold text-lg mt-2">
                                {customer.pan}
                            </p>
                        </div>

                    </div>
                </div>


                {/* Financial Information */}
                <div className="bg-white border border-slate-200 rounded-2xl shadow-lg overflow-hidden">

                    <div className="bg-[#021d3a] px-6 py-5 border-b-4 border-[#d97706]">
                        <h2 className="text-xl font-bold text-white">
                            Financial Information
                        </h2>
                        <p className="text-slate-400 text-sm mt-1">
                            Loan amount and interest details
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 p-6">

                        {/* Amount */}
                        <div className="border-2 border-[#021d3a] rounded-xl p-5 bg-slate-50">
                            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                                Principal Amount
                            </p>

                            <p className="text-3xl font-black text-[#021d3a] mt-2">
                                ₹ {customer.amount.toLocaleString()}
                            </p>
                        </div>

                        {/* Interest Rate */}
                        <div className="border-2 border-[#d97706] rounded-xl p-5 bg-amber-50">
                            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                                Interest Rate
                            </p>

                            <p className="text-3xl font-black text-[#d97706] mt-2">
                                {customer.interestRate}%
                            </p>

                            <p className="text-sm text-slate-500 mt-1">
                                Monthly Interest
                            </p>
                        </div>

                        {/* Interest */}
                        <div className="border border-emerald-200 rounded-xl p-5 bg-emerald-50">
                            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                                Interest Amount
                            </p>

                            <p className="text-2xl font-black text-emerald-600 mt-2">
                                ₹ {customer.interestAmount.toLocaleString()}
                            </p>
                        </div>

                        {/* Total */}
                        <div className="border-2 border-[#021d3a] rounded-xl p-5 bg-[#021d3a]">
                            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                                Total Amount
                            </p>

                            <p className="text-3xl font-black text-[#fbbf24] mt-2">
                                ₹ {customer.totalAmount.toLocaleString()}
                            </p>

                            <p className="text-sm text-slate-400 mt-1">
                                Principal + Interest
                            </p>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-3 p-6 border-t border-slate-200">


                            <Link href={`/customer/${customer.id}/edit`}
                                className="bg-[#d97706] hover:bg-[#b45309] text-white font-bold py-3 px-6 rounded-xl transition shadow-md"
                            >
                                Edit Customer
                            </Link>


                            <button
                                className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-xl transition shadow-md"
                            >
                                Delete Customer
                            </button>

                        </div>

                    </div>
                </div>

            </div>
        </div>
    );


}