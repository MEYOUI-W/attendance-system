import React from 'react'

// icon

// hook
import { useState } from 'react';


function Navbar({isOpen ,setIsOpen}) {
    console.log(isOpen)
  return (
    <nav className='flex w-full p-4 bg-white shadow-lg justify-end items-center'>
       <div className=' w-full flex justify-end'>
           <div className='flex flex-row items-center gap-2'>
              <span>Admin</span>
              <canvas className='bg-gray-500 h-[40px] w-[40px] rounded-full border-2 shadow-sm shadow-gray-500 '></canvas>
          </div>
       </div>
       
    </nav>
  )
}

export default Navbar
