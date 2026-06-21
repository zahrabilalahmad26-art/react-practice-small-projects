import React from 'react'

const Header = () => {
  return (
    <div className='mt-[20px] sticky h-[70px] bg-pink-500 flex text-black '>
      <p className='pl-[10px] font-extrabold text-xl' >&#x2124;<br></br>ZAZI</p>
      <ul className='flex  justify-center items-center ml-[150px]'>
        <li className='pl-[60px]'>Home</li>
        <li className='pl-[60px]'>About</li>
        <li className='pl-[60px]'>Contact</li>
        <li className='pl-[60px]'>More</li>
        <li className='pl-[60px]'>AI</li>
      </ul>
    </div>

  )
}

export default Header
