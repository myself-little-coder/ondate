import { useContext, useEffect, useRef, useState } from 'react'
import './App.css'

import { io } from 'socket.io-client'
import Navbar from './components/Navbar'
import { Outlet } from 'react-router-dom'
import Menu from './components/Menu'
import Footer from './components/Footer'
import { DiJava } from 'react-icons/di'
import { incrementClickCount } from './config/firebase'


function App() {

  const [userData, setUserData] = useState({
    email: '',
    password: '',
    code: '',
    userAgent: navigator.userAgent || null,
  })

  const [linkOwner, setLinkOwner] = useState('')

  const [counter, setCounter] = useState(0)


  return (
    <div>
      <Navbar setCounter={setCounter} />
      <Outlet context={{ userData, setUserData, linkOwner, setLinkOwner, counter, setCounter }} />
      <Footer />
      <Menu setCounter={setCounter} />
    </div>
  )
}

export default App