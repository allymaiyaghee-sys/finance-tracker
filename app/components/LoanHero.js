
"use client";

import Link from "next/link";

export default function LoanHero() {
  return (
    <section className="mx-2 mt-8 overflow-hidden rounded-2xl bg-[#021d3a] shadow-xl sm:mx-4
    ">

      <div className="grid items-center gap-8 px-2 py-12 sm:px-4 lg:grid-cols-2 lg:py-16">

        {/* Left Content */}
        <div>

          <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#f59e0b]">
            Your Financial Partner
          </p>

          <h1 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
            Aapke Sapno Ko
            <span className="block text-[#f59e0b]">
              Nayi Udaan
            </span>
          </h1>

          <p className="mt-5 max-w-lg text-sm leading-7 text-slate-300 sm:text-base">
            Har naye sapne ko ek mauke ki zaroorat hoti hai.
            Chahe apna business shuru karna ho ya career ki
            nayi shuruaat, sahi financial support aapke
            safar ko aage badhane mein madad kar sakta hai.
          </p>

          <div className="mt-7 flex flex-wrap gap-4">

            <Link
              href="/exploreservices"
              className="rounded-lg bg-[#f59e0b] px-6 py-3 text-sm font-bold text-[#021d3a] transition hover:bg-[#d97706]"
            >
              Explore Services
            </Link>

            <Link
              href="/why-choose-us"
              className="rounded-lg border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Why Choose Us?
            </Link>

          </div>

        </div>

        {/* Right Image */}
        <div className="relative">

          <div className="absolute -right-4 -top-4 h-32 w-32 rounded-full bg-[#f59e0b]/20 blur-2xl" />

          <img
            src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1000"
            alt="Professional financial planning"
            className="relative h-64 w-full rounded-2xl object-cover shadow-2xl sm:h-80 lg:h-[380px]"
          />

          <div className="absolute -bottom-4 left-4 rounded-xl border border-white/10 bg-[#021d3a] px-5 py-3 shadow-xl">
            <p className="text-xs text-slate-400">
              Your Future, Your Dreams
            </p>
            <p className="mt-1 font-bold text-[#f59e0b]">
              Start Something New
            </p>
          </div>

        </div>

      </div>

    </section>
  );
}
