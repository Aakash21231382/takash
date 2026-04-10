
import React from "react";

import { useNavigate } from "react-router-dom";

function Features({ head, desc, cards }) {

  const navigate = useNavigate();
  
  return (
    <section className="py-16 bg-gray-50" to="features ">

      
      <div className="text-center max-w-3xl mx-auto mb-12 px-4">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
          {head}
        </h1>
        <p className="text-gray-600 mt-4">
          {desc}
        </p>
      </div>


      <div className="max-w-6xl mx-auto px-6 grid gap-8 
                      sm:grid-cols-2 lg:grid-cols-3">

        {cards.map((card, index) => {
          const Icon = card.icon;

          return (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl shadow-md 
                         hover:shadow-xl hover:-translate-y-2 
                         transition duration-300 cursor-pointer group"
                         onClick={() => navigate(card.link)}
            >
          
              <div className="w-12 h-12 flex items-center justify-center 
                              bg-gradient-to-r from-indigo-500 to-purple-500 
                              text-white rounded-xl mb-4 text-xl shadow-md 
                              group-hover:scale-110 transition">
                <Icon />
              </div>

              <h2 className="text-xl font-semibold text-gray-800 mb-2">
                {card.head}
              </h2>

              <p className="text-gray-600 text-sm">
                {card.desc}
              </p>
            </div>
          );
        })}

      </div>
    </section>
  );
}

export default Features;