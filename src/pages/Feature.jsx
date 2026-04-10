import React from "react";
import { useNavigate } from "react-router-dom";

function Features({ head, desc, cards }) {

  const navigate = useNavigate();
  return (
    <section className="py-20 bg-gray-50">

       
      <div className="text-center max-w-3xl mx-auto mb-14 px-4">
        <h1 className="text-4xl font-bold text-gray-900">
          {head}
        </h1>
        <p className="text-gray-600 mt-4">
          {desc}
        </p>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.id}
              onClick={()=> navigate(card.link)}
              className="bg-white p-6 rounded-2xl shadow-md 
              hover:shadow-xl hover:-translate-y-2 
              transition duration-300 group"
            >
              {/* Icon */}
              <div className="w-14 h-14 flex items-center justify-center 
              bg-gradient-to-r from-indigo-500 to-purple-500 
              text-white rounded-xl mb-4 text-xl 
              group-hover:scale-110 transition">
                <Icon />
              </div>

              {/* Title */}
              <h2 className="text-xl font-semibold text-gray-800 mb-2">
                {card.head}
              </h2>

              {/* Desc */}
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