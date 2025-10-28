import React from 'react'
import signin from '../../assets/images/signin.svg'

const Navbar = () => {
  return (
    

<nav class="bg-[#1D84F3]">
  <div class="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
  <a href="" class="flex items-center space-x-3 rtl:space-x-reverse">
     
      <span class="text-white text-3xl">LOGO</span>
  </a>
  <div class="flex md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse gap-3">
    <div className='bg-[#FA5747] text-[18px] text-white px-5 py-2 rounded-[15px] ml-12'><button type="button" class="flex gap-3 font-semibold"><span className='flex'><img src={signin} alt="" /></span>Sign Up</button></div>
    <div className='bg-[#FA5747] text-[18px] text-white px-5 py-2 rounded-[15px]'><button type="button" class=" font-semibold">Dowload App</button></div>
      
      
      <button data-collapse-toggle="navbar-sticky" type="button" class="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600" aria-controls="navbar-sticky" aria-expanded="false">
        <span class="sr-only">Open main menu</span>
        <svg class="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 17 14">
            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M1 1h15M1 7h15M1 13h15"/>
        </svg>
    </button>
  </div>
  <div class="items-center justify-between hidden w-full md:flex md:w-auto md:order-1 ml-auto" id="navbar-sticky">
    <ul class="flex flex-col p-4 md:p-0 mt-4 font-medium space-x-12 text-[18px]  md:flex-row md:mt-0 text-white">
      <li>
        <a href="#" class="block text-white font-semibold">Book Venues</a>
      </li>
      <li>
        <a href="#" class="block text-white font-semibold">Event</a>
      </li>
      <li>
        <a href="#" class="block text-white font-semibold">Traning</a>
      </li>
      <li>
        <a href="#" class="block text-white font-semibold">Highlights</a>
      </li>
      <li>
        <a href="#" class="block text-white font-semibold">About Us</a>
      </li>
    </ul>
  </div>
  </div>
</nav>

  )
}

export default Navbar