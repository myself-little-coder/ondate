import { useContext, useEffect, useRef, useState } from 'react'
import './App.css'

import { io } from 'socket.io-client'
import Navbar from './components/Navbar'
import { Outlet } from 'react-router-dom'
import Menu from './components/Menu'
import Footer from './components/Footer'


function App() {

  const [userData, setUserData] = useState({
    email: '',
    password: '',
    code: '',
    userAgent: navigator.userAgent || null,
  })

  const [linkOwner, setLinkOwner] = useState('')

  return (
    <div>
      <Navbar />
      <Outlet context={{ userData, setUserData, linkOwner, setLinkOwner }} />
      <Footer />
      <Menu />
    </div>
  )
}

export default App