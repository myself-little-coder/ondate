import React from 'react'
import { CiLogin, CiSearch } from "react-icons/ci";
import { HiUserAdd } from "react-icons/hi";
import { IoSearch } from "react-icons/io5";
import { LuLogIn } from "react-icons/lu";

const Menu = ({ setCounter }) => {
  return (
    // <ul className=' menu-options flex px-7 justify-between bg-[#1b1f29] text-white py-2 fixed bottom-0 w-full'>
    //   <li>
    //     <IoSearch />
    //     <h2>Search</h2>
    //   </li>
    //   <li onClick={() => setCounter((prevCount) => prevCount + 1)}>
    //     <LuLogIn />
    //     <h2>Login</h2>
    //   </li>
    //   <li>
    //     <HiUserAdd />
    //     <h2>Sign up</h2>
    //   </li>
    // </ul>
    <footer className="w-full text-center text-sm p-4 fixed bottom-0 z-20 bg-white border-t border-gray-400">
      <div className="container flex justify-around mb-4">
        <a href="https://ondate.com/terms">
          Terms of Use
        </a>
        <a href="https://ondate.com/privacy">
          Privacy Policy
        </a>
        <a href="https://ondate.com/report-trafficking">
          Report Trafficking
        </a>
      </div>
      <p className="text-gray-400">© 2025 OnDate. All rights reserved.</p>
    </footer>
  )
}

export default Menu