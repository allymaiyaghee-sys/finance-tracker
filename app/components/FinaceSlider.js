"use client";

import { useState, useEffect } from "react";

const slides = [
  {
    title: "Personal Finance",
    subtitle: "Make Your Financial Dreams Come True",
    description:
      "Get the financial support you need for your personal goals. Manage your expenses, fulfill your needs and build a better future.",
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1400&q=85",
    tag: "PERSONAL FINANCE",
    button: "Explore More",
  },
  {
    title: "Improve Your Business",
    subtitle: "Give Your Business a New Growth",
    description:
      "Take your business to the next level with the right financial support. Grow your ideas, expand your business and achieve more.",
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=85",
    tag: "BUSINESS GROWTH",
    button: "Grow Your Business",
  },
  {
    title: "Career Dreams",
    subtitle: "Build a Better Future for Yourself",
    description:
      "Don't let financial problems stop your dreams. Get the support you need to learn new skills and build a successful career.",
    image:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1400&q=85",
    tag: "CAREER SUPPORT",
    button: "Start Your Journey",
  },
];

export default function FinanceSlider() {

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {

  const interval = setInterval(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, 2000);

  return () => clearInterval(interval);

}, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) =>
      (prev - 1 + slides.length) % slides.length
    );
  };

  const slide = slides[currentSlide];

  return (
    <section className="bg-slate-50 py-8">

      <div className="w-full px-2 sm:px-4 mx-auto">

        <div className="relative h-[480px] overflow-hidden rounded-3xl bg-[#021d3a] shadow-2xl">

          <div className="grid h-full grid-cols-1 md:grid-cols-2">

            {/* Left Side - Text */}

            <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-16 text-white">

              <span className="text-[#f59e0b] text-sm font-bold tracking-[3px] mb-5">
                {slide.tag}
              </span>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-5">
                {slide.title}
              </h2>

              <h3 className="text-xl text-[#f59e0b] font-semibold mb-4">
                {slide.subtitle}
              </h3>

              <p className="text-slate-300 text-base sm:text-lg leading-8 mb-8">
                {slide.description}
              </p>

              <button className="bg-[#f59e0b] hover:bg-[#d97706] text-[#021d3a] font-bold px-7 py-3 rounded-lg w-fit transition">
                {slide.button}
              </button>

            </div>

            {/* Right Side - Image */}

            <div className="relative h-[300px] md:h-full overflow-hidden">

              <img
                key={slide.image}
                src={slide.image}
                alt={slide.title}
                className="absolute inset-0 w-full h-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-r from-[#021d3a]/30 to-transparent"></div>

            </div>

          </div>

          {/* Previous / Next Buttons */}

          <button
            onClick={prevSlide}
            aria-label="Previous slide"
            className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-[#f59e0b] text-[#021d3a] w-10 h-10 rounded-full text-xl font-bold transition"
          >
            &#8592;
          </button>

          <button
            onClick={nextSlide}
            aria-label="Next slide"
            className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-[#f59e0b] text-[#021d3a] w-10 h-10 rounded-full text-xl font-bold transition"
          >
            &#8594;
          </button>

        </div>

        {/* Three Slider Dots */}

        <div className="flex justify-center gap-3 mt-7">

          {slides.map((item, index) => (
            <button
              key={item.title}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              className={`h-3 rounded-full transition-all duration-300 ${
                currentSlide === index
                  ? "w-10 bg-[#f59e0b]"
                  : "w-3 bg-slate-300 hover:bg-[#d97706]"
              }`}
            />
          ))}

        </div>

      </div>

    </section>
  );
}
