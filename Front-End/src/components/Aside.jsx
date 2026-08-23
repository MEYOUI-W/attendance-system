import React from 'react'

// icons
import { FaUserGraduate, FaUsers, FaHome } from "react-icons/fa";
import { MdSpaceDashboard } from "react-icons/md";
import { SiGoogleclassroom } from "react-icons/si";
import { IoSettingsSharp } from "react-icons/io5";
import { LiaSignOutAltSolid } from "react-icons/lia";
import { FaChevronLeft } from "react-icons/fa";


// image

// react-router-dom
import { NavLink , useNavigate } from 'react-router-dom'
import { useState } from 'react';


function Aside({ isOpen, setIsOpen }) {
    const navigate = useNavigate();
    const handleLogout = () => {
        // ลบข้อมูล Login
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        // กลับไปหน้า Login
        navigate("/login", { replace: true });
    };

    return (
        <div className={`flex flex-col h-screen bg-white shadow  ${isOpen ? "w-20 " : "w-full max-w-max "}`}>

            <aside className='flex flex-col h-full justify-between '>
                <div className='w-full'>
                    <div className={`flex p-4 gap-2 items-center border-b relative bg-sky-400 rounded-br-[20px] ${isOpen ? "justify-center" : ""}`}>
                        <button type="button" onClick={() => setIsOpen(prev => !prev)} className={`p-2 text-gray-400 rounded-full  
                            hover:border shadow transition duration-100 ease-in-out text-center absolute  bottom-[-16.4px] z-[999] text-center bg-white ${isOpen ? "rotate-180 right-[-15px]" : "rotate-0 right-[-15px] "}`}>< FaChevronLeft /></button>
                        <div className="flex p-2 rounded-[4px] shadow bg-white text-gray-500">
                            <FaUserGraduate size={24} />
                        </div>
                        <div className={`${isOpen ? "hidden" : ""}`}>
                            <h1 className='font-bold text-[16px] text-white'>TRACK</h1>
                            <p className='text-[10px] text-white'>University Check-in</p>
                        </div>
                    </div>
                    <ul className={`flex flex-col gap-2 p-2 w-full ${isOpen ? "justify-center" : ""}`}>
                        <li className={`flex w-full  ${isOpen ? "justify-center" : ""}`} >
                            <NavLink
                                to="/Home"
                                className={({ isActive }) =>
                                    `flex gap-2 items-center rounded-[4px] text-gray-500  transition ${isOpen ? "p-2" : "px-4 py-3 w-full"
                                    } ${isActive ? "bg-sky-300 text-white" : "hover:bg-sky-100 hover:text-gray-500"
                                    }`
                                }
                            >

                                <FaHome size={24} />
                                <span className={`${isOpen ? "hidden" : "flex"} `}>Home</span>
                            </NavLink>
                        </li>
                        <li className={`flex w-full  ${isOpen ? "justify-center" : ""}`}>
                            <NavLink
                                to="/UserMS"
                                className={({ isActive }) =>
                                    `flex gap-2 items-center rounded-[4px] text-gray-500  transition ${isOpen ? "p-2" : "px-4 py-3 w-full"
                                    } ${isActive ? "bg-sky-300 text-white" : "hover:bg-sky-100 hover:text-gray-500"
                                    }`
                                }
                            >

                                <FaUsers size={24} />
                                <span className={`${isOpen ? "hidden" : "flex"} `}>Users Mangement</span>
                            </NavLink>
                        </li>
                        <li className={`flex w-full  ${isOpen ? "justify-center" : ""}`}>
                            <NavLink
                                to="/ClassMs"
                                className={({ isActive }) =>
                                    `flex gap-2 items-center rounded-[4px] text-gray-500  transition ${isOpen ? "p-2" : "px-4 py-3 w-full"
                                    } ${isActive ? "bg-sky-300 text-white" : "hover:bg-sky-100 hover:text-gray-500"
                                    }`
                                }
                            >

                                <SiGoogleclassroom size={24} />
                                <span className={`${isOpen ? "hidden" : "flex"} `}>Class Mangement</span>
                            </NavLink>
                        </li>


                    </ul>
                </div>
                <div className='p-2'>
                    <li className={`flex   ${isOpen ? "justify-center" : ""}`}>
                        <button
                            onClick={handleLogout}
                            className={
                                `flex gap-2 items-center rounded-[4px] text-gray-500 text-white bg-red-400 transition ${isOpen ? "p-2" : "px-4 py-3 w-full"} `}
                        >

                            <LiaSignOutAltSolid size={24} />
                            <span className={`${isOpen ? "hidden" : "flex"} `}>Sign Out</span>
                        </button>
                    </li>

                </div>
            </aside>
        </div >
    )
}

export default Aside
