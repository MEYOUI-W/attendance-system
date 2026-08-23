import React from 'react'
import { NavLink, Outlet } from 'react-router-dom'
// components
import UserTable from '../components/UserTable'

function UserManagement() {
  return (
    <div className='w-full mx-auto flex flex-col  h-full bg-white rounded-lg width-full shadow-lg '>
      <ul className={`flex gap-2 p-2 justify-end`}>
        <li className={`flex `} >
          <NavLink
            to="all"
            className={({ isActive }) =>
              `flex gap-2 items-center rounded-[4px] text-gray-500  transition p-2 inset-shadow-black
              ${isActive ? "bg-sky-300 text-white" : "hover:bg-sky-100 hover:text-gray-500 bg-white shadow-sm "}`
            }
          >

            {/* <FaHome size={24} /> */}
            <span className="">Users</span>
          </NavLink>
        </li>
        <li className={`flex`} >
          <NavLink
            to="teacher"
            className={({ isActive }) =>
              `flex gap-2 items-center rounded-[4px] text-gray-500  transition p-2 
              ${isActive ? "bg-sky-300 text-white" : "hover:bg-sky-100 hover:text-gray-500 bg-white shadow-sm "}`
            }
          >

            {/* <FaHome size={24} /> */}
            <span className="">Teacher</span>
          </NavLink>
        </li>
        <li className={`flex`} >
          <NavLink
            to="Student"
            className={({ isActive }) =>
              `flex gap-2 items-center rounded-[4px] text-gray-500  transition p-2 
              ${isActive ? "bg-sky-300 text-white" : "hover:bg-sky-100 hover:text-gray-500 bg-white shadow-sm "}`
            }
          >

            {/* <FaHome size={24} /> */}
            <span className="">Student</span>
          </NavLink>
        </li>
      </ul>
      <Outlet />
    </div>
  )
}

export default UserManagement
