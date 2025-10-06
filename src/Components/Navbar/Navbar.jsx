import React, { useState } from 'react'
import { FaHeart } from "react-icons/fa";
import { IoBagHandleSharp } from "react-icons/io5";
import { CiSearch } from "react-icons/ci";
import { IoMenu } from "react-icons/io5";
import { RxCross2 } from "react-icons/rx";
import { Link } from 'react-router-dom';

const Navbar = () => {

  const [showMenu, setShowMenu] = useState(false);

  const toggleMenu = () => {
    setShowMenu(!showMenu);
  }


  return (
    <header className='bg-white top-0 left-0 right-0 fixed shadow-2xl py-2 z-50'>
      <nav className='max-w-[1400px] mx-auto flex justify-between h-[7vh] items-center px-10'>

        {/* logo */}
        <Link to="/" className='font-bold text-zinc-800 md:text-2xl text-xl'>Gr<span className='text-orange-600 text-xl'>O</span>ziFy</Link>

        {/* Desktop Menu */}
        <ul className='md:flex hidden gap-6 font-semibold text-zinc-800 tracking-wide '>
          <li><Link to="/" className='hover:text-gray-400 text-orange-600'>Home</Link></li>
          <li><a href="#" className='hover:text-gray-400'>About Us</a></li>
          <li><a href="#" className='hover:text-gray-400'>Process</a></li>
          <li><a href="#" className='hover:text-gray-400'>Contact Us</a></li>
          
        </ul>

        {/* Nav Action */}

        <div className='flex gap-x-5 items-center'>
          {/* Input field */}
          <div className='md:flex hidden  border-2 border-orange-500 rounded-full'>
          <input type="text" placeholder='Search...' name='searchBar' className='flex-1 h-[5vh] px-3  focus:outline-none'/>

          <button className='bg-gradient-to-b from-orange-500 to-orange-600 text-white w-9 h-9 m-0.5 flex justify-center items-center rounded-full text-xl'><CiSearch /></button>
          </div>

          <a href="#" className='text-zinc-800 text-2xl'><FaHeart/></a>
          <a href="#" className='text-zinc-800 text-2xl'><IoBagHandleSharp /></a>

          {/* Hambergur menu */}
          <a href="#" onClick={toggleMenu} className='text-3xl md:hidden sm-block'>{showMenu ? <RxCross2 /> : <IoMenu />}</a>
        </div>

        {/* Mobile Menu */}

        <ul className={`bg-orange-200/80 backdrop-blur-xl rounded-lg p-5 items-center text-2xl gap-y-15 py-10 flex flex-col sm-block md:hidden font-bold text-gray-900 tracking-wide absolute top-30 -left-full transform -translate-x-1/2 transition-all duration-500 shadow-xl ${showMenu ? 'left-1/2' : ""}`}>
          <li><a href="#" className='hover:text-gray-400 text-orange-600'>Home</a></li>
          <li><a href="#" className='hover:text-gray-400'>About Us</a></li>
          <li><a href="#" className='hover:text-gray-400'>Process</a></li>
          <li><a href="#" className='hover:text-gray-400'>Contact Us</a></li>

          <li className='flex md:hidden sm-block border-2 border-orange-500 rounded-full'>
          <input type="text" placeholder='Search...' name='searchBar' className='flex-1 h-[5vh] px-3  focus:outline-none'/>

          <button className='bg-gradient-to-b from-orange-500 to-orange-600 text-white w-9 h-9 m-0.5 flex justify-center items-center rounded-full text-xl'><CiSearch /></button>
          </li>
          
        </ul>

      </nav>
    </header>
  )
}

export default Navbar
