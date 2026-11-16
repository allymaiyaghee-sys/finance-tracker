"use client";

export default function FinanceInfo() {
return ( <section className="mt-8 overflow-hidden bg-[#021d3a] px-6 py-10 text-white shadow-lg sm:px-10"> <div className="mx-auto max-w-5xl text-center">


    <div className="mx-auto mb-4 h-1 w-16 rounded-full bg-[#f59e0b]" />

    <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-[#f59e0b]">
      Finance Management
    </p>

    <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
      Simple Finance. Better Management.
    </h2>

    <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
      Manage your customers, loan amounts and interest details in one
      simple and organized place. Keep your financial records clear,
      accessible and easy to track.
    </p>

    <div className="mt-8 grid gap-4 sm:grid-cols-3">

      <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
        <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#f59e0b] text-lg font-bold text-[#021d3a]">
          ₹
        </div>

        <h3 className="font-bold text-white">
          Loan Tracking
        </h3>

        <p className="mt-2 text-xs leading-5 text-slate-400">
          Keep loan amounts and payment calculations organized.
        </p>
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
        <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#f59e0b] text-sm font-bold text-[#021d3a]">
          %
        </div>

        <h3 className="font-bold text-white">
          Interest Management
        </h3>

        <p className="mt-2 text-xs leading-5 text-slate-400">
          Easily track monthly interest and total payable amounts.
        </p>
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
        <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#f59e0b] text-sm font-bold text-[#021d3a]">
          ✓
        </div>

        <h3 className="font-bold text-white">
          Organized Records
        </h3>

        <p className="mt-2 text-xs leading-5 text-slate-400">
          Keep customer information structured and easy to manage.
        </p>
      </div>

    </div>

    <div className="mt-8 border-t border-white/10 pt-6">
      <p className="text-sm font-medium text-slate-300">
        Simple records.
        <span className="mx-2 text-[#f59e0b]">•</span>
        Better tracking.
        <span className="mx-2 text-[#f59e0b]">•</span>
        Smarter finance management.
      </p>
    </div>

  </div>
</section>


);
}
