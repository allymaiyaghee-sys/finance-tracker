
export default function FinanceServices() {
  return (
    <section
      id="finance-services"
      className="bg-slate-50 px-6 py-16 sm:px-10"
    >

      <div className="mx-auto max-w-6xl">

        {/* Heading */}
        <div className="mb-12 text-center">

          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#d97706]">
            What We Offer
          </p>

          <h2 className="mt-3 text-3xl font-extrabold text-[#021d3a] sm:text-4xl">
            Financial Solutions For You
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500">
            Har zaroorat aur naye sapne ke liye
            financial support ke options ko samjhein.
            Aapki journey mein hum aapke saath hain.
          </p>

        </div>

        {/* Service Cards */}
        <div className="grid gap-6 md:grid-cols-3">

          {/* Card 1 */}
          <div className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-[#f59e0b] hover:shadow-xl">

            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#021d3a] text-2xl text-[#f59e0b]">
              ₹
            </div>

            <h3 className="text-xl font-bold text-[#021d3a]">
              Personal Loan
            </h3>

            <p className="mt-3 text-sm leading-7 text-slate-500">
              Personal financial needs, important expenses
              aur zaroori kaamon ke liye loan options.
            </p>

            <div className="mt-6 border-t border-slate-100 pt-5">
              <span className="text-sm font-bold text-[#d97706]">
                Financial Support →
              </span>
            </div>

          </div>

          {/* Card 2 */}
          <div className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-[#f59e0b] hover:shadow-xl">

            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#021d3a] text-2xl text-[#f59e0b]">
              <span>↗</span>
            </div>

            <h3 className="text-xl font-bold text-[#021d3a]">
              Business Support
            </h3>

            <p className="mt-3 text-sm leading-7 text-slate-500">
              Apna business shuru karne ya existing
              business ko aage badhane ke liye financial options.
            </p>

            <div className="mt-6 border-t border-slate-100 pt-5">
              <span className="text-sm font-bold text-[#d97706]">
                Grow Your Business →
              </span>
            </div>

          </div>

          {/* Card 3 */}
          <div className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-[#f59e0b] hover:shadow-xl">

            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#021d3a] text-2xl text-[#f59e0b]">
              <span>★</span>
            </div>

            <h3 className="text-xl font-bold text-[#021d3a]">
              Career Support
            </h3>

            <p className="mt-3 text-sm leading-7 text-slate-500">
              Education, skill development aur career
              ki nayi shuruaat ke liye financial assistance options.
            </p>

            <div className="mt-6 border-t border-slate-100 pt-5">
              <span className="text-sm font-bold text-[#d97706]">
                Build Your Future →
              </span>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
