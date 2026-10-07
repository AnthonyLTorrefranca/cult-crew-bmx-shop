// import React from 'react'
import './Product_Card.css' 

export default function Product_Card({title, price, image}) {
  return (
    <div id="product-card" className="w-150 bg-green-500">
        <img src={image} alt={title} />
        <h3>{title}</h3>
        <p>₱{price}</p>
    </div>
  )
}
