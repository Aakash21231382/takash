import React, { useState } from "react";
import { useCaseData } from "../data/Data";

const UseCases = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  
  const activeData = useCaseData[activeIndex];
  
  return (
    <section className="py-16 bg-gray-100">
    
  
      <div className="flex flex-wrap justify-center gap-4 mb-10 ">
        {useCaseData.map((item, index) => (
          <button
            key={index}
            onClick={() => setActiveIndex(index)}
            className={`px-4 py-2 rounded-lg border transition 
              ${
                activeIndex === index
                  ? "bg-indigo-600 text-white"
                  : "bg-white text-gray-700 hover:bg-indigo-100"
              }`}
          >
            {item.title}
          </button>
        ))}
      </div>

     
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center bg-white p-8 rounded-2xl shadow">

      
        <div>
          <h2 className="text-2xl font-bold mb-4">
            {activeData.title}
          </h2>

          <p className="text-gray-600 mb-4">
            {activeData.desc}
          </p>

          <h3 className="font-semibold mb-2">Key Benefits:</h3>

          <ul className="space-y-2 text-gray-700">
            {activeData.benefits.map((b, i) => (
              <li key={i}> {b}</li>
            ))}
          </ul>

          <button className="mt-6 px-5 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
            Learn More
          </button>
        </div>

        <div >
          <img
            src={activeData.image}
            alt={activeData.title}
            className="rounded-xl shadow-lg "
          />
        </div>
      </div>
    </section>
  );
};

export default UseCases;