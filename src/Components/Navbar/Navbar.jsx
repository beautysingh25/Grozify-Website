import React from 'react'
import { FaHeart } from "react-icons/fa";
import { IoBagHandleSharp } from "react-icons/io5";
import { CiSearch } from "react-icons/ci";

const Navbar = () => {
  return (
    <header className='bg-white shadow-2xl py-2'>
      <nav className='max-w-[1400px] mx-auto flex justify-between h-[7vh] items-center px-10'>

        {/* logo */}
        <a href="#Home" className='font-bold'>Gr<span className='text-orange-600 text-xl'>O</span>ziFy</a>

        {/* Desktop Menu */}
        <ul className='flex gap-6 font-semibold text-gray-900 tracking-wide'>
          <li><a href="#" className='hover:text-gray-400 text-orange-600'>Home</a></li>
          <li><a href="#" className='hover:text-gray-400'>About Us</a></li>
          <li><a href="#" className='hover:text-gray-400'>Process</a></li>
          <li><a href="#" className='hover:text-gray-400'>Contact Us</a></li>
          
        </ul>

        {/* Nav Action */}

        <div className='flex gap-x-5 items-center'>
          {/* Input field */}
          <div className='flex  border-2 border-orange-500 rounded-full'>
          <input type="text" placeholder='Search...' name='searchBar' className='flex-1 h-[5vh] px-3  focus:outline-none'/>

          <button className='bg-gradient-to-b from-orange-400 to-orange-500 text-white w-9 h-9 m-0.5 flex justify-center items-center rounded-full text-xl'><CiSearch /></button>
          </div>

          <a href="#" className='text-zinc-800 text-2xl'><FaHeart/></a>
          <a href="#" className='text-zinc-800 text-2xl'><IoBagHandleSharp /></a>
        </div>

      </nav>
    </header>
  )
}

export default Navbar
