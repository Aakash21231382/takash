import React from 'react'
import Video from '../assets/video.mp4'

const WatchDemo = ({ head, desc }) => {
  return (
    <div className="w-full flex flex-col items-center justify-center px-4 py-8 md:py-12">

      {/* Content Wrapper */}
      <div className="max-w-4xl w-full text-center">

        {/* Heading */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
          {head}
        </h1>

        {/* Description */}
        <p className="text-gray-600 text-sm sm:text-base md:text-lg mb-6">
          {desc}
        </p>

        {/* Video */}
        <div className="w-full rounded-xl overflow-hidden shadow-lg">
          <video
            className="w-full h-auto rounded-xl"
            controls
          >
            <source src={Video} type="video/mp4" />
          </video>
        </div>

      </div>
    </div>
  )
}

export default WatchDemo