import React from "react";

const Growthprice = ({ head, intro, sections }) => {
  return (
    <section className="p-10 text-center max-w-xl mx-auto bg-orange-50 rounded-xl shadow-md m-[30px]">
      
      {/* Header */}
      <h1 className="text-2xl font-bold mb-3">{head}</h1>
      <p className="text-gray-600 mb-6">{intro}</p>

      {/* Content */}
      <div className="space-y-6 text-left">
        {sections.map((section, i) => (
          <div key={i}>
            
            {/* Section Title */}
            <h2 className="text-lg font-semibold mb-2">
              {section.title}
            </h2>

            {/* List */}
            <ul className="list-disc pl-5 space-y-1 text-gray-700">
              {section.list.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>

          </div>
        ))}
      </div>
    </section>
  );
};

export default Growthprice;