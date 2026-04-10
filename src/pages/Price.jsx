import React from "react";
import { useNavigate } from "react-router-dom";

const Pricing = ({ head, desc, plans }) => {
  const navigate = useNavigate();
  return (
    <section className="py-20 bg-gradient-to-br from-indigo-50 to-purple-100">

     
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-gray-900">{head}</h1>
        <p className="text-gray-600 mt-4">{desc}</p>
      </div>

   
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-4 gap-8">

        {plans.map((plan) => (
          <div
            key={plan.id}
            // onClick={() => navigate(plan.link)}
            className={`p-6 rounded-2xl bg-white shadow-lg border cursor-pointer  ${plan.theme} 
            hover:shadow-2xl transition duration-300 relative`}
          >
     
            <span className="absolute top-3 right-3 text-xs bg-indigo-600 text-white px-3 py-1 rounded-full">
              {plan.highlight}
            </span>

            <h2 className="text-xl font-bold text-gray-800">
              {plan.name}
            </h2>

            <p className="text-gray-500 text-sm mt-2">
              {plan.desc}
            </p>

            <div className="text-3xl font-bold mt-4 text-gray-900">
              {plan.price}
            </div>

            <ul className="mt-4 space-y-2 text-gray-600 text-sm">
              {plan.features.map((f, i) => (
                <li key={i}> {f}</li>
              ))}
            </ul>

      
            <button className="mt-6 w-full py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition cursor-pointer"   onClick={() => navigate(plan.link)}>
              {plan.cta}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Pricing;