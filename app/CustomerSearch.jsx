"use client";

import { useState } from "react";
import Link from "next/link";

export default function CustomerSearch({ customers }) {
    const [search, setSearch] = useState("");

    const results = customers.filter((c) =>
        c.fullName.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="relative w-full">
            <input
                type="text"
                placeholder="Search customer by name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className={`w-full px-4 py-3 ${search.trim() !== "" ? "rounded-t-xl" : "rounded-xl"
                    } bg-slate-700 border border-slate-700 text-white placeholder-slate-400 outline-none`}
            />

            {search.trim() !== "" && (
                <div className="absolute left-0 right-0 top-full mt-[0.50px] bg-slate-700 rounded-b-xl shadow-xl z-50 overflow-hidden">

                    {results.length > 0 ? (
                        results.map((c) => (
                            <Link
                                key={c._id}
                                href={"/customer/" + c._id}
                                onClick={() => setSearch("")}
                                className="block px-4 py-3 text-slate-200 hover:bg-white/7 border-b border-slate-800"
                            >
                                {c.fullName}
                            </Link>
                        ))
                    ) : (
                        <p className="px-4 py-3 text-slate-400">
                            No Customer Found!
                        </p>
                    )}
                </div>
            )}
        </div>
    );
}