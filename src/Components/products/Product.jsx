import React from 'react'

function Product({pro}) {
    
    
  return (
    <>
        <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 flex mb-5 max-w-4xl">
      <div className=" w-64  bg-gray-100">
        <img src={pro.image} alt={pro.title} className="w-full h-full object-contain p-4"/>
       
      </div>
      
      <div className="flex-1 p-6 flex flex-col justify-between">
        <div>
          <div className="mb-2">
            <span className="text-xs text-gray-500 uppercase font-semibold">{pro.category}</span>
          </div>
          <h3 className="text-2xl font-bold text-gray-800 mb-3">{pro.title}</h3>
          
          <p className="text-gray-600 mb-4">{pro.description.substring(0, 150)}...</p>
          
          <div className="flex items-center mb-4">
            <div className="flex text-yellow-400 text-lg">
              <i className="fa-solid fa-star"></i>
              <i className="fa-solid fa-star"></i>
              <i className="fa-solid fa-star"></i>
              <i className="fa-solid fa-star"></i>
              <i className="fa-regular fa-star"></i>
            </div>
            <span className="text-gray-500 ml-2">({pro.rating.count} rəy)</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <div>
            <span className="text-3xl font-bold text-blue-600">${pro.price}</span>
          </div>
          
          <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition flex items-center space-x-2">
            <i className="fa-solid fa-cart-shopping"></i>
            <span>Səbətə əlavə et</span>
          </button>
        </div>
      </div>
    </div>
    </>
  )
}

export default Product
