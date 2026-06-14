// import React from 'react'
import './Product_Card.css' 

export default function Product_Card({title, price, image}) {
  return (
    <div id="product-card">
        <img src={image} alt={title} />
        <h3>{title}</h3>
        <p>₱{price}</p>
    </div>
  )
}
