import React, { useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

function Testimonials({ head, desc, cards }) {
  const [activeIndex, setActiveIndex] = useState(0);

  const prevSlide = () => {
    setActiveIndex((prev) =>
      prev === 0 ? cards.length - 1 : prev - 1
    );
  };

  const nextSlide = () => {
    setActiveIndex((prev) =>
      prev === cards.length - 1 ? 0 : prev + 1
    );
  };

  const active = cards[activeIndex];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">

      {/* Heading */}
      <div className="text-center mb-12 px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          {head}
        </h2>
        <p className="text-gray-600 mt-3 max-w-xl mx-auto">
          {desc}
        </p>
      </div>

      {/* Card */}
      <div className="relative max-w-4xl mx-auto px-6">

        <div className="bg-white/80 backdrop-blur-md border border-gray-200 p-8 md:p-10 rounded-3xl shadow-xl">

         

          <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-8 italic">
            {active.text}
          </p>

          
          <div className="flex items-center gap-4">
            <img
              src={active.image}
              alt={active.name}
              className="w-14 h-14 rounded-full object-cover border"
            />

            <div>
              <h4 className="font-semibold text-gray-900">
                {active.name}
              </h4>
              <p className="text-sm text-gray-500">
                {active.role}
              </p>
              <p className="text-blue-600 text-sm font-medium">
                {active.company}
              </p>
            </div>
          </div>
        </div>

        {/* Left Button */}
        <button
          onClick={prevSlide}
          className="absolute top-1/2 -left-4 -translate-y-1/2 bg-white shadow-md p-3 rounded-full hover:bg-blue-600 hover:text-white transition"
        >
          <FaChevronLeft />
        </button>

        {/* Right Button */}
        <button
          onClick={nextSlide}
          className="absolute top-1/2 -right-4 -translate-y-1/2 bg-white shadow-md p-3 rounded-full hover:bg-blue-600 hover:text-white transition"
        >
          <FaChevronRight />
        </button>
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-3 mt-8">
        {cards.map((_, index) => (
          <button
            key={index}
            onClick={() => setActiveIndex(index)}
            className={`w-3 h-3 rounded-full transition ${
              activeIndex === index
                ? "bg-blue-600 scale-125"
                : "bg-gray-300"
            }`} 
          />
        ))}
      </div>

    </section>
  );
}

export default Testimonials;