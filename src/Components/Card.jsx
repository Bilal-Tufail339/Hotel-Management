import React from 'react'
import "./Card.css"

const Card = ({ title, items }) => {
  return (
    <div className='card'>
      <h1>{title}</h1>
      <ul>
        {items.map((dish, index) => (
          <li key={index}>{dish}</li>
        ))}
      </ul>
    </div>
  )
}

export default Card

