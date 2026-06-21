import React from 'react'

const Card = ({title,descrip,contact,im}) => {
  return (
    <div className='w-[300px] h-[300px] m-[20px] border-2 border-pink-500 text-black'>
      <img src={im} className='w-[300px] h-[150px]'/><br></br>
      <h3 className='font-bold'>{title}</h3>
      <p className='text-sm'>{descrip}</p>
      <p className='text-sm font-bold'>{contact}</p>
    </div>
  )
}

export default Card
