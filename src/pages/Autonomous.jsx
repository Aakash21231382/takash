import React from "react";

const Autonomous = ({ head, desc, uses }) => {
  return (
    <section className="max-w-5xl mx-auto px-6 py-12">
      {/* Main Heading */}
      <div className="text-center mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          {head}
        </h1>
        <p className="text-gray-600 text-base md:text-lg">{desc}</p>
      </div>

      {/* Uses / Features */}
      <div className="space-y-8">
        {uses.map((item, i) => (
          <div key={i} className="bg-orange-100 p-6 rounded-2xl shadow-md">
            <h2 className="text-2xl font-semibold text-gray-800 mb-3">
              {item.head}
            </h2>

            {/* Paragraph */}
            {item.title && <p className="text-gray-600 mb-3">{item.title}</p>}

            {/* List */}
            {item.list && (
              <ul className="list-disc list-inside text-gray-600 space-y-1">
                {item.list.map((li, index) => (
                  <li key={index}>{li}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Autonomous;