import React from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Profilepage from './pages/Profilepage'
import {Toaster} from 'react-hot-toast'
import { useContext } from 'react'
import { AuthContext } from '../context/AuthContext'


const App = () => {
  const {authUser} = useContext(AuthContext)
  return (
    <div className="min-h-screen bg-[#070b14] relative overflow-hidden">
      
      <div className="fixed -top-40 -left-40 w-[500px] h-[500px] bg-cyan-400/5 rounded-full blur-[130px] pointer-events-none"></div>
      <div className="fixed -bottom-40 -right-40 w-[500px] h-[500px] bg-violet-500/5 rounded-full blur-[130px] pointer-events-none"></div>
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] bg-indigo-500/5 rounded-full blur-[140px] pointer-events-none"></div>

      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#101827',
            color: '#e2e8f0',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '14px'
          }
        }}
      />

      <div className="relative z-10 min-h-screen">
        <Routes>
          <Route path='/' element={authUser ? <Home/> :<Navigate to="/login"/>}/>
          <Route path='/login' element={!authUser ? <Login/> : <Navigate to="/"/>}/>
          <Route path='/profile' element={authUser ? <Profilepage/> :<Navigate to="/login"/> }/>
        </Routes>
      </div>
    </div>
  )
}


export default App
