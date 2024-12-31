import React from 'react'
import logo from '../assets/tryst-link-logo.png'
import { Link, useNavigate } from 'react-router-dom'

const Navbar = ({ setCounter }) => {

  const navigate = useNavigate()

  return (
    <div className=' bg-[#1b1f29] text-white flex justify-between px-4 py-2'>
      <img className=' h-12' src={logo} alt="Logo" />
      <div className=' flex text-lg font-medium items-center gap-1'>
        <h2 onClick={() => setCounter((prevCount) => prevCount + 1)}>Login</h2>
        <p className=' text-base font-normal'>or</p>
        <h2>Sign up</h2>
      </div>
    </div>
  )
}

export default Navbar