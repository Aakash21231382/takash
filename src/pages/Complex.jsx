// import React from 'react'

// const Complex = ({head,desc, uses}) => {
//   return (
//     <div className='max-w-6xl'>
//       <div>
//         <h1>{head}</h1>
//         <p>{desc}</p>
//       </div>
      
//       <div>
//         {uses.map((item, i) =>{
//         return(
//             <div key={i}>
//               <div>
//                 <h2>{item.head}</h2>
//               {item.title && <p>{item.title}</p>}
//               </div>
// list1
//               <div>
//               {item.list1 && (
//                 <ul>
//                   {item.list1.map((li,index) => (
//                     <li key={index}>{li}</li>
//                   ))}
//                 </ul>
//               )}
//               </div>
      // list2
//               <div>
//                 {item.list2 && (
//                   <ul>
//                     {item.list2.map((li,index) => (
//                       <li key={index}>{li}</li>
//                     ))}
//                   </ul>
//                 )}
//               </div>
//             </div>
//     )
          
//         })}
//       </div>
//     </div>
//   )
// }

// export default Complex;








import React from "react";

const Complex = ({ head, desc, uses }) => {
  return (
    <section className="max-w-6xl mx-auto px-6 py-12">
   
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-4xl font-bold text-gray-900 mb-4">
          {head}
        </h1>
        <p className="text-gray-600 text-lg md:text-xl">{desc}</p>
      </div>

   
      <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {uses.map((item, i) => (
          <div
            key={i}
            className="bg-blue-100 p-6 rounded-2xl shadow-md hover:shadow-xl transition-transform transform hover:-translate-y-2"
          >
   
            <h2 className="text-2xl font-semibold text-gray-800 mb-3">
              {item.head}
            </h2>

           
            {item.title && <p className="text-gray-600 mb-3">{item.title}</p>}

     
            {item.list1 && (
              <ul className="list-disc list-inside text-gray-600 mb-3 space-y-1">
                {item.list1.map((li, index) => (
                  <li key={index}>{li}</li>
                ))}
              </ul>
            )}

       
            {item.list2 && (
              <ul className="list-disc list-inside text-gray-600 space-y-1">
                {item.list2.map((li, index) => (
                  <li key={index}>{li}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Complex;
