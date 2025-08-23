import React from 'react'
import logo from '../assets/logo.svg'
import { Link, useNavigate } from 'react-router-dom'

const Navbar = ({ setCounter }) => {

  const navigate = useNavigate()

  return (
    <div className=' bg-gray-100 border-b border-b-gray-300 text-white p-3'>
      <img className=' h-10' src={logo} alt="Logo" />
    </div>
  )
}

export default Navbar