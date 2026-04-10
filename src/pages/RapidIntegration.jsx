import React from 'react';

const RapidIntegration = ({ head, title }) => {
  return (
    <section className="bg-gray-50 py-16 px-4">
      
      <div className="max-w-4xl mx-auto text-center">
        
        {/* Heading */}
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
          {head}
        </h1>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-md p-8 
        hover:shadow-2xl hover:-translate-y-2 
        transition-all duration-300 ease-in-out">
          
          <p className="text-gray-600 text-lg leading-relaxed">
            {title}
          </p>

        </div>

      </div>

    </section>
  );
};

export default RapidIntegration;