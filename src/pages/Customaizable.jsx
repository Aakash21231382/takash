import React from 'react';

const Customaizable = ({ head, title }) => {
  return (
    <section className="bg-gray-50 py-16 px-4 flex justify-center">
      
      <div className="max-w-2xl w-full text-center bg-white p-8 rounded-2xl shadow-md
      hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
        
        {/* Heading */}
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          {head}
        </h1>

        {/* Description */}
        <p className="text-gray-600 text-lg leading-relaxed">
          {title}
        </p>

      </div>

    </section>
  );
};

export default Customaizable;