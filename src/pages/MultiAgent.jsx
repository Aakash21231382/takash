// import React from 'react';
// const MultiAgent = ({head, desc,multi}) => {
//   return (
//   <section className='bg-gray-50 max-w-6xl '>
     
//       <div className=''>
//         <h1 >{head}</h1>
//         <p>{desc}</p>
//       </div>

//       <div>
        
//         {multi.map((item, i) =>{
//           return (
//           <div key={i}>
//             <div>
//               <h2>{item.head}</h2>
//               <p>{item.title}</p>
//             </div>

//             <div>
             
//               {item.list && (
//                 <ul>
//                   {item.list.map((li, index) =>{
//                   return  <li key={index}>{li}</li>
//                   })}
//                 </ul>
//               )}
//             </div>
//           </div>
//           )
//         })}
//       </div>
   
//   </section>
//   )
// }

// export default MultiAgent;

import React from 'react';

const MultiAgent = ({ head, desc, multi }) => {
  return (
    <section className="bg-gray-50 py-12 px-4">
      
  
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          {head}
        </h1>
        <p className="text-gray-600 text-lg">
          {desc}
        </p>
      </div>

    
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto justify-content-center">
        
        {multi.map((item, i) => {
          return (
            <div
              key={i}
              className="bg-white rounded-2xl shadow-md p-6 
              hover:shadow-2xl hover:-translate-y-2 
              transition-all duration-300 ease-in-out group justify-center "
            >
              
   
              <div className="mb-4">
                <h2 className="text-xl font-semibold text-gray-800 group-hover:text-blue-600 transition">
                  {item.head}
                </h2>
                <p className="text-gray-500 mt-2 text-sm">
                  {item.title}
                </p>
              </div>

          
              <div className="h-[1px] bg-gray-200 my-4"></div>

             
              <div>
                {item.list && (
                  <ul className="space-y-2">
                    {item.list.map((li, index) => {
                      return (
                        <li
                          key={index}
                          className="text-gray-600 text-sm flex items-center gap-2 
                          hover:text-blue-500 transition"
                        >
                          <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                          {li}
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </div>
          );
        })}

      </div>

    </section>
  );
};

export default MultiAgent;