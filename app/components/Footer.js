export default function Footer() {

     return (
    <footer className="w-full bg-[#021d3a] border-t border-slate-700 text-slate-300 mt-auto">

      <div className="max-w-7xl mx-auto px-6 pt-12 pb-8">

        {/* Main Footer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Company Info */}
          <div>
            <h2 className="text-2xl font-extrabold text-white mb-4">
              Ally<span className="text-[#fbbf24]">maiya</span>
            </h2>

            <p className="text-sm text-slate-400 leading-7">
              Smart Finance & Customer Management Solutions.
              Making financial management simple and organized.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 bg-slate-800/70 px-4 py-2 rounded-full border border-slate-700">
              <span className="text-green-400">●</span>
              <span className="text-xs text-slate-300">
                Your Finance Management Partner
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3 text-sm">
              <li>
                <a href="/" className="hover:text-[#fbbf24] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="/dashboard" className="hover:text-[#fbbf24] transition-colors">
                  Dashboard
                </a>
              </li>
              <li>
                <a href="/AddCustomer" className="hover:text-[#fbbf24] transition-colors">
                  Add Customer
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-bold text-lg mb-5">
              Our Services
            </h3>

            <ul className="space-y-3 text-sm text-slate-400">
              <li>Customer Management</li>
              <li>Finance Tracking</li>
              <li>Loan Management</li>
              <li>Customer Records</li>
            </ul>
          </div>

          {/* Support & Security */}
          <div>
            <h3 className="text-white font-bold text-lg mb-5">
              Need Help?
            </h3>

            <p className="text-sm text-slate-400 leading-6 mb-4">
              Have a question? We are here to help you.
            </p>

            <div className="border border-slate-700 rounded-xl p-4 bg-slate-800/40">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[#fbbf24] text-xl">✦</span>
                <span className="text-white font-semibold text-sm">
                  Secure & Responsible
                </span>
              </div>

              <p className="text-xs text-slate-400 leading-5">
                Your customer information deserves careful handling.
              </p>
            </div>
          </div>

        </div>

        {/* Finance Insights */}
        <div className="mt-12 p-5 rounded-2xl border border-slate-700 bg-gradient-to-r from-[#082b50] to-[#0b2340] flex flex-col md:flex-row justify-between items-center gap-4">

          <div>
            <h3 className="text-white font-bold text-base">
              ✨ Smart Finance Management
            </h3>

            <p className="text-sm text-slate-400 mt-1">
              Stay organized. Manage customers. Track your finances.
            </p>
          </div>

          <a
            href="/dashboard"
            className="px-5 py-2.5 rounded-lg bg-[#fbbf24] text-[#021d3a] font-bold text-sm hover:bg-yellow-300 transition-all hover:scale-105"
          >
            Explore Dashboard →
          </a>

        </div>

        {/* Bottom Footer */}
        <div className="border-t border-slate-700 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">

          <p className="text-xs text-slate-500 text-center">
            © {new Date().getFullYear()}{" "}
            <span className="text-white font-bold">Allymaiya</span>.
            All Rights Reserved.
          </p>

          <div className="flex items-center gap-5 text-xs font-semibold">
            <a href="#" className="hover:text-[#fbbf24] transition-colors">
              Privacy Policy
            </a>

            <a href="#" className="hover:text-[#fbbf24] transition-colors">
              Terms of Service
            </a>

            <a href="#top" className="text-[#fbbf24] hover:text-yellow-300 transition-colors">
              Back to Top ↑
            </a>
          </div>

        </div>

      </div>
    </footer>
  );
}