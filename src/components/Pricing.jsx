import React, { useState } from "react";

function Pricing({ head, desc, plans }) {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section className="py-20 bg-gray-50">

      {/* Heading */}
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold">
          {head}
        </h2>
        <p className="text-gray-600 mt-2">{desc}</p>
      </div>

      {/* Toggle */}
      <div className="flex justify-center mb-12">
        <div className="bg-gray-200 p-1 rounded-full flex items-center gap-2">
          <button
            onClick={() => setIsYearly(false)}
            className={`px-4 py-2 rounded-full text-sm transition ${
              !isYearly ? "bg-white shadow font-semibold" : ""
            }`}
          >
            Monthly
          </button>

          <button
            onClick={() => setIsYearly(true)}
            className={`px-4 py-2 rounded-full text-sm transition ${
              isYearly ? "bg-white shadow font-semibold" : ""
            }`}
          >
            Yearly
          </button>  
        </div>
       <span className="mt-2 px-2"> Save 20% off</span>
      </div>

    
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 px-6">

        {plans.map((plan, index) => {
          const price = isYearly ? plan.yearly : plan.monthly;

          return (
            <div
              key={index}
              className={`relative p-6 rounded-2xl border transition hover:shadow-xl
              ${
                plan.highlight
                  ? "border-indigo-600 scale-105 bg-white"
                  : "bg-white"
              }`}
            >

              {/* Badge */}
              {plan.highlight && (
                <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-indigo-600 text-white text-xs px-3 py-1 rounded-full">
                  {plan.badge}
                </span>
              )}

              <h3 className="text-xl font-semibold mb-2">
                {plan.name}
              </h3>

              <p className="text-gray-500 text-sm mb-4">
                {plan.desc}
              </p>

              {/* Price */}
              <div className="mb-4">
                {plan.custom ? (
                  <span className="text-2xl font-bold">
                    Custom Pricing
                  </span>
                ) : (
                  <>
                    <span className="text-3xl font-bold">
                      ${price}
                    </span>
                    <span className="text-gray-500">
                      {isYearly ? "/year" : "/month"}
                    </span>
                  </>
                )}
              </div>

              
              <button
                className={`w-full py-2 rounded-lg mb-6 transition
                ${
                  plan.highlight
                    ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white"
                    : "border hover:bg-gray-100"
                }`}
              >
                {plan.button}
              </button>

              {/* Features */}
              <ul className="space-y-2 text-sm text-gray-600">
                {plan.features.map((f, i) => (
                  <li key={i}>✔ {f}</li>
                ))}
              </ul>
            </div>
          );
        })}

      </div>
    </section>
  );
}

export default Pricing;