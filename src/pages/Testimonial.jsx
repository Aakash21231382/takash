// import React, { useState } from "react";
// import { FaStar } from "react-icons/fa";

// const Testimonials = ({ head, desc, cards }) => {
//   const [index, setIndex] = useState(0);

//   const next = () => setIndex((prev) => (prev + 1) % cards.length);
//   const prev = () => setIndex((prev) => (prev - 1 + cards.length) % cards.length);

//   const t = cards[index];

//   return (
//     <section className="py-20 bg-gradient-to-br from-gray-900 to-black text-white">

//       {/* Heading */}
//       <div className="text-center mb-12">
//         <h1 className="text-4xl font-bold">{head}</h1>
//         <p className="text-gray-400 mt-4">{desc}</p>
//       </div>

//       {/* Card */}
//       <div className="max-w-3xl mx-auto bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-xl text-center">

//         {/* Rating */}
//         <div className="flex justify-center mb-4 text-yellow-400">
//           {[...Array(t.rating)].map((_, i) => (
//             <FaStar key={i} />
//           ))}
//         </div>

//         {/* Text */}
//         <p className="text-lg italic mb-6">"{t.text}"</p>

//         {/* Impact */}
//         <div className="text-indigo-400 font-semibold mb-4">
//           {t.impact}
//         </div>

//         {/* User */}
//         <div className="flex flex-col items-center">
//           <img
//             src={t.image}
//             alt=""
//             className="w-14 h-14 rounded-full mb-2"
//           />
//           <h3 className="font-semibold">{t.name}</h3>
//           <p className="text-sm text-gray-400">
//             {t.role} • {t.company}
//           </p>
//         </div>
//       </div>

//       {/* Controls */}
//       <div className="flex justify-center gap-6 mt-6">
//         <button onClick={prev} className="px-4 py-2 bg-gray-700 rounded-lg">←</button>
//         <button onClick={next} className="px-4 py-2 bg-indigo-600 rounded-lg">→</button>
//       </div>
//     </section>
//   );
// };

// export default Testimonials;












// auto slide ka code ha yea
  import React, { useState, useEffect } from "react";
import { FaStar } from "react-icons/fa";

const Testimonials = ({ head, desc, cards }) => {
  const [index, setIndex] = useState(0);

  const next = () =>
    setIndex((prev) => (prev + 1) % cards.length);

  const prev = () =>
    setIndex((prev) => (prev - 1 + cards.length) % cards.length);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % cards.length);
    }, 3000); 

    return () => clearInterval(interval);
  }, [cards.length]);

  const t = cards[index];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 to-black text-white">

      {/* Heading */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold">{head}</h1>
        <p className="text-gray-400 mt-4">{desc}</p>
      </div>

      {/* Card */}
      <div className="max-w-3xl mx-auto bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-xl text-center">

        {/* Rating */}
        <div className="flex justify-center mb-4 text-yellow-400">
          {[...Array(t.rating)].map((_, i) => (
            <FaStar key={i} />
          ))}
        </div>

        {/* Text */}
        <p className="text-lg italic mb-6">"{t.text}"</p>

        {/* Impact */}
        <div className="text-indigo-400 font-semibold mb-4">
          {t.impact}
        </div>

        {/* User */}
        <div className="flex flex-col items-center">
          <img
            src={t.image}
            alt=""
            className="w-14 h-14 rounded-full mb-2"
          />
          <h3 className="font-semibold">{t.name}</h3>
          <p className="text-sm text-gray-400">
            {t.role} • {t.company}
          </p>
        </div>
      </div>

      {/* Controls */}
      <div className="flex justify-center gap-6 mt-6">
        <button onClick={prev} className="px-4 py-2 bg-gray-700 rounded-lg">
          ←
        </button>
        <button onClick={next} className="px-4 py-2 bg-indigo-600 rounded-lg">
          →
        </button>
      </div>
    </section>
  );
};

export default Testimonials;