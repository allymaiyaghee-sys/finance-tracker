
import Link from "next/link";

const strengths = [
  {
    icon: "🤝",
    title: "Customer First",
    desc: "Your needs matter to us. We focus on understanding your requirements and offering suitable guidance.",
    number: "01",
  },
  {
    icon: "⚡",
    title: "Simple Process",
    desc: "We aim to make every step easy to understand, convenient and hassle-free.",
    number: "02",
  },
  {
    icon: "🔍",
    title: "Clear Information",
    desc: "We believe in sharing clear information so customers can make informed decisions.",
    number: "03",
  },
  {
    icon: "💼",
    title: "Professional Support",
    desc: "Get helpful assistance and guidance throughout your financial service journey.",
    number: "04",
  },
  {
    icon: "📞",
    title: "Customer Assistance",
    desc: "We value your questions and focus on providing helpful customer support.",
    number: "05",
  },
  {
    icon: "🌟",
    title: "Quality Service",
    desc: "We continuously work towards improving our services and customer experience.",
    number: "06",
  },
];

const steps = [
  {
    number: "01",
    title: "Share Your Needs",
    desc: "Tell us what kind of financial service you are looking for.",
    icon: "📝",
  },
  {
    number: "02",
    title: "Get Guidance",
    desc: "Understand the available services and relevant information.",
    icon: "💡",
  },
  {
    number: "03",
    title: "Move Forward",
    desc: "Proceed with the appropriate process and required documents.",
    icon: "🚀",
  },
  {
    number: "04",
    title: "Get Assistance",
    desc: "Receive support for your questions throughout the process.",
    icon: "🤝",
  },
];

export default function WhyChooseUs() {
  return (
    <main className="min-h-screen bg-[#F8FAFC] text-[#021d3a]">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden px-5 py-20 sm:py-10">

        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-orange-200/40 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-blue-100/60 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

          <div>

            <span className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-4 py-2 text-xs font-bold uppercase tracking-widest text-orange-600">
              <span className="h-2 w-2 rounded-full bg-orange-500" />
              Why Choose Allmayiya?
            </span>

            <h1 className="mt-7 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              Your Trust Is Our
              <span className="block bg-gradient-to-r from-[#f59e0b] to-[#d97706] bg-clip-text text-transparent">
                Greatest Priority.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-600">
              Har financial journey mein sahi guidance aur clear
              information zaroori hoti hai. Hamara focus hai aapko
              simple, convenient aur helpful financial service
              experience dena.
            </p>

                <div className="mt-8 flex flex-wrap gap-4">

                <Link
                    href="/services"
                    className="mt-8 inline-flex rounded-xl bg-[#021d3a] px-8 py-4 font-bold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-slate-800 "
                >
                    Explore Services →
                </Link>

                <Link
                    href="/"
                    className="mt-8 rounded-xl border border-slate-300 bg-white px-8 py-4 text-sm font-bold text-[#021d3a] transition duration-300 hover:-translate-y-1 hover:border-[#f59e0b]"
                >
                    Back to Home
                </Link>

                </div>

          </div>

          {/* Hero Visual */}
          <div className="relative">

            <div className="absolute -right-4 -top-4 h-28 w-28 rounded-full bg-orange-200/60 blur-2xl" />

            <div className="relative overflow-hidden rounded-3xl border border-white bg-white p-3 shadow-2xl shadow-slate-200">

              <img
                src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1000"
                alt="Professional financial guidance"
                className="h-72 w-full rounded-2xl object-cover sm:h-96"
              />

              <div className="absolute bottom-7 left-7 right-7 rounded-2xl border border-white/50 bg-white/95 p-5 shadow-xl backdrop-blur">

                <p className="text-xs font-bold uppercase tracking-widest text-orange-500">
                  Our Commitment
                </p>

                <h3 className="mt-2 text-xl font-extrabold text-[#021d3a]">
                  Building Trust Through Service
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  Your goals. Our guidance.
                </p>

              </div>

            </div>
          </div>

        </div>
      </section>

      {/* STRENGTHS SECTION */}
      <section className="bg-white px-5 py-20">

        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-14 max-w-2xl text-center">

            <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
              Our Strengths
            </p>

            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              What Makes Us Different?
            </h2>

            <p className="mt-4 leading-7 text-slate-500">
              We believe good service starts with understanding,
              transparency and customer satisfaction.
            </p>

          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {strengths.map((item) => (
              <div
                key={item.number}
                className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC] p-7 transition duration-300 hover:-translate-y-2 hover:border-orange-300 hover:bg-white hover:shadow-xl hover:shadow-orange-100/50"
              >

                <div className="absolute right-5 top-4 text-5xl font-black text-slate-100 transition group-hover:text-orange-100">
                  {item.number}
                </div>

                <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-100 text-3xl transition duration-300 group-hover:bg-[#f59e0b]">
                  {item.icon}
                </div>

                <h3 className="relative mt-6 text-xl font-bold">
                  {item.title}
                </h3>

                <p className="relative mt-3 text-sm leading-7 text-slate-500">
                  {item.desc}
                </p>

                <div className="mt-6 h-1 w-12 rounded-full bg-[#f59e0b] transition-all duration-300 group-hover:w-24" />

              </div>
            ))}

          </div>
        </div>
      </section>

      {/* PROCESS SECTION */}
      <section className="px-5 py-20">

        <div className="mx-auto max-w-7xl">

          <div className="mb-14 text-center">

            <p className="text-sm font-bold uppercase tracking-widest text-orange-500">
              How We Work
            </p>

            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              Simple Steps, Better Experience
            </h2>

            <p className="mt-4 text-slate-500">
              A clear approach to helping you move forward.
            </p>

          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {steps.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-slate-200 bg-white p-7 text-center shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >

                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFF7E6] text-3xl">
                  {step.icon}
                </div>

                <p className="mt-5 text-sm font-extrabold tracking-widest text-orange-500">
                  STEP {step.number}
                </p>

                <h3 className="mt-2 text-lg font-bold">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {step.desc}
                </p>

              </div>
            ))}

          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="px-5 pb-20">

        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-orange-100 bg-[#FFF7E6] px-6 py-14 text-center sm:px-12 sm:py-16">

          <div className="absolute -right-12 -top-16 h-48 w-48 rounded-full bg-orange-200/40 blur-3xl" />

          <div className="relative">

            <p className="text-sm font-bold uppercase tracking-widest text-orange-600">
              Let's Get Started
            </p>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Your Financial Journey Starts Here.
            </h2>

            <p className="mx-auto mt-4 max-w-xl leading-7 text-slate-600">
              Explore our services and discover the financial
              assistance and information available to you.
            </p>

            <Link
              href="/services"
              className="mt-8 inline-flex rounded-xl bg-[#021d3a] px-8 py-4 font-bold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-slate-800"
            >
              Explore Our Services →
            </Link>

          </div>
        </div>
      </section>

    </main>
  );
}
