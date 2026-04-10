import React from "react";
import { useNavigate } from "react-router-dom";

const UseCases = ({ head, desc, cases }) => {

  const navigate = useNavigate();
  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">

      {/* Heading */}
      <div className="text-center max-w-3xl mx-auto mb-16 px-4">
        <h1 className="text-4xl font-bold">{head}</h1>
        <p className="text-gray-400 mt-4">{desc}</p>
      </div>

      {/* Layout */}
      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-10">

        {cases.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.id}
              onClick={() => navigate(item.link)}
              className="relative p-8 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 
              hover:bg-gradient-to-r hover:from-indigo-500 hover:to-purple-600 
              transition duration-300 group cursor-pointer"
            >
              {/* Highlight Tag */}
              <span className="absolute top-4 right-4 text-xs bg-indigo-600 px-3 py-1 rounded-full">
                {item.highlight}
              </span>

              {/* Icon */}
              <div className="text-4xl mb-4 text-indigo-400 group-hover:text-white transition">
                <Icon />
              </div>

              {/* Title */}
              <h2 className="text-2xl font-semibold mb-2">
                {item.title}
              </h2>

              {/* Desc */}
              <p className="text-gray-400 group-hover:text-white transition">
                {item.desc}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default UseCases;