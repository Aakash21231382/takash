import React from 'react'
import Build from '../assets/image3.png';
const BuildPage = ({head,desc,title,data}) => {
  return (
    <div className='max-w-6xl '>
        <div className="text-center max-w-3xl mx-auto mb-14 px-4">
        <h1 className="text-4xl font-bold text-gray-900">
          {head}
        </h1>
        <p className="text-gray-600 mt-4">
          {desc}
        </p>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-6 mt-10 px-4">

 
  <div className="w-full md:w-1/2 flex justify-center">
    <img
      src={Build}
      alt="build"
      className="w-full max-w-sm md:max-w-md rounded-xl shadow-md mb-5 md:m-5"
    />
  </div>


  <div className="w-full md:w-1/2 text-center md:text-left border border-gray-300 border-2 rounded-2xl">
    <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 m-5">
      {title}
    </h1>
    <p className="text-gray-600 text-sm sm:text-base leading-relaxed m-5">
      {data}
    </p>
  </div>

</div>
    </div>
  )
}

export default BuildPage
