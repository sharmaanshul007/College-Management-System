import React from 'react'

export default function TimeTableCard(item) {
  console.log(item);   
  return (
    <div className="w-full flex justify-center items-center mt-6">
  <div className="w-full max-w-md bg-white border-2 border-gray-300 shadow-lg rounded-xl overflow-hidden transform hover:scale-105 transition duration-300 ease-in-out">
    <img
      src={process.env.REACT_APP_MEDIA_LINK + "/" + item.item.link}
      alt={item.item.name}
      className="w-full h-48 object-cover"
    />
    <div className="p-6 flex flex-col items-center">
      {/* Category Badge */}
      <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full mb-3">
        {item.item.category}
      </span>

      {/* Name */}
      <h2 className="text-2xl font-bold text-gray-800 mb-2">{item.item.name}</h2>
    </div>
  </div>
</div>



  )
}
