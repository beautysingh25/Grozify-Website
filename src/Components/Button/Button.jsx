import React from 'react'

const Button = (props) => {
  return (
    <button 
      className='bg-gradient-to-b from-orange-500 to-orange-600 text-white px-6 py-2 rounded-lg md:text-lg ml-3 hover:scale-105 hover:to-orange-700 transition-all duration-300 cursor-pointer'>{props.content}
    </button>
  )
}

export default Button
