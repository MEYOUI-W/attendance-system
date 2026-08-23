import React, { useEffect } from 'react'

// react-router-dom
import { Outlet, useNavigate } from 'react-router-dom'

// conponents
import Aside from '../components/Aside'
import Navbar from '../components/Navbar'

// pages
// import Dashborad from '../page/Dashborad'
import { useState } from 'react'
function MainLayout() {
  const [isOpen, setIsOpen] = useState(false)
  
  return (
    <div className="h-screen flex flex-row w-full ">
      <Aside setIsOpen={setIsOpen} isOpen={isOpen} />

      <main className={`flex flex-col w-full h-full bg-black`}>
        <Navbar setIsOpen={setIsOpen} isOpen={isOpen} />
        <div className="flex flex-col w-full h-full p-4 bg-gray-100 ">
          <Outlet />
        </div>
      </main>
    </div>
  )
}

export default MainLayout
