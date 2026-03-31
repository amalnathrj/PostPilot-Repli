import React, { useState } from 'react'
import logo from '../assets/logo.png'

const NavBar = () => {
    const [open, setOpen] = useState(false)

    return (
        <div className="w-full ">
            <nav>
                <div className="flex justify-between items-center px-6 lg:px-10 py-4">


                <div className="cursor-pointer">
                    <img className="w-[140px] md:w-[180px]" src={logo} alt="Logo" />
                </div>


                <div
                    className="lg:hidden text-2xl cursor-pointer"
                    onClick={() => setOpen(!open)}
                >
                    {open ? "✕" : "☰"}
                </div>


                <ul className="hidden lg:flex gap-8 items-center text-sm text-[#3b3b3b] tracking-wide font-[inter]">

                    <li className="hover:text-[#FF6D2C] cursor-pointer">Resource <i className="fa-solid fa-angle-down"></i></li>
                    <li className="hover:text-[#FF6D2C] cursor-pointer">Success stories</li>
                    <li className="hover:text-[#FF6D2C] cursor-pointer">Company <i className="fa-solid fa-angle-down"></i></li>
                    <li className="hover:text-[#FF6D2C] cursor-pointer">Pricing</li>

                    <li>
                        <button className="
                            h-10 w-20 bg-white rounded-lg shadow-[3px_3px_0px_black]
                            transition duration-200
                            hover:translate-x-[3px] hover:translate-y-[3px]
                            hover:shadow-none
                            border-2
                             cursor-pointer
                        ">
                            Login
                        </button>

                        
                    </li>

                    <li>
                        <button className="
                            h-10 w-[180px] bg-[#FF6D2C] text-white rounded-lg
                            shadow-[3px_3px_0px_black]
                            transition duration-200
                            hover:translate-x-[3px] hover:translate-y-[3px]
                            hover:shadow-none
                            border-2 border-black
                             cursor-pointer
                            
                        ">
                            Create free account
                        </button>
                    </li>
                </ul>
            </div>


            {open && (
                <div className="lg:hidden px-6 pb-4">
                    <ul className="flex flex-col gap-4 text-sm text-[#3b3b3b] font-[inter]">

                        <li className="hover:text-[#FF6D2C] cursor-pointer">Resource <i className="fa-solid fa-angle-down"></i></li>
                        <li className="hover:text-[#FF6D2C] cursor-pointer">Success stories</li>
                        <li className="hover:text-[#FF6D2C] cursor-pointer">Company <i className="fa-solid fa-angle-down"></i></li>
                        <li className="hover:text-[#FF6D2C] cursor-pointer">Pricing</li>

                        <button className="
                            w-full h-10 bg-white rounded-lg shadow-[3px_3px_0px_black]
                            transition duration-200
                            hover:translate-x-[3px] hover:translate-y-[3px]
                            hover:shadow-none
                            border-2 border-black
                            cursor-pointer
                        ">
                            Login
                        </button>

                        <button className="
                            w-full h-10 bg-[#FF6D2C] text-white rounded-lg
                            shadow-[3px_3px_0px_black]
                            transition duration-200
                            hover:translate-x-[3px] hover:translate-y-[3px]
                            hover:shadow-none
                            border-2 border-black
                            cursor-pointer
                        ">
                            Create free account
                        </button>

                    </ul>
                </div>
            )}

            </nav>

            
        </div>
    )
}

export default NavBar
