/* import { useState } from 'react' */
import {Routes,Route} from 'react-router-dom'

import Login from './pages/Login'
import Register from './pages/Register'
import Home from './pages/Home'
import DashboardClient from './pages/DashboardClient'
import DashboardDriver from './pages/DashboardDriver'
import Contact from './pages/Contact'
import Footer from './components/Footer'
import Services from './pages/Services'
import About from './pages/About'
import { AuthProvider } from './context/AuthContext'

import './App.css'


function App() {
  

  return (
    <>
      <AuthProvider>
        <Routes>
          
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<Home />} />
          <Route path="/dashclient" element={<DashboardClient />} />
          <Route path="/dashdriver" element={<DashboardDriver />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/services" element={<Services />} />
          <Route path="/about" element={<About />} />

        </Routes>
      
          <Footer/>
      </AuthProvider>
    </>
  )
}

export default App
