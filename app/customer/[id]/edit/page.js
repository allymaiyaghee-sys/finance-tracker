
import Customer from "@/app/models/Customer";
import connectDB from "@/connectDB/db";
import Link from "next/link";

export default async function EditCustomerPage({ params }) {
    await connectDB();

    const { id } = await params;

    const customer = await Customer.findById(id);

    if (!customer) {
        return <div className="p-6">Customer not found</div>;
    }

    return (
        <div className="min-h-screen bg-slate-50 p-8">
            <div className="max-w-4xl mx-auto bg-white p-6 rounded-xl shadow-md">

                <h1 className="text-3xl font-bold text-[#021d3a] mb-6">
                    Edit Customer
                </h1>

                <p className="text-slate-600">
                    Customer Name: {customer.fullName}
                </p>

                <p className="text-slate-600 mt-2">
                    Mobile Number: {customer.mobile}
                </p>

                <Link
                    href={`/customer/${customer.id}`}
                    className="inline-block mt-6 bg-[#021d3a] text-white px-5 py-3 rounded-lg"
                >
                    Back to Customer Details
                </Link>

            </div>
        </div>
    );
}
