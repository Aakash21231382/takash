import React from 'react'

const SecureComplent = ({head, title, desc,data}) => {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <h1 className="text-4xl md:text-4xl font-bold text-gray-900 mb-4">{head}</h1>

      
      

      <div className='bg-pink-100 border rounded-2xl hover:shadow-xl transition-transform transform hover:-translate-y-2'>
      <p className="text-gray-600 text-lg md:text-xl m-[40px]">{title}</p>
      <p className="text-gray-600 text-lg md:text-xl m-[40px]">{desc}</p>
      <p className="text-gray-600 text-lg md:text-xl m-[40px]">{data}</p>
      </div>
    </div>
  )
}

export default SecureComplent
