import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Header from './components/Header'
import Footer from './components/Footer'
import Download from './pages/Download'
import Info from './pages/Info'
import Pnf from './pages/Pnf'
import Resume from './pages/Resume'
import Saved from './pages/Saved'
import View from './pages/View'
import { Box } from '@mui/material'


function App() {
  return (
    <>
    <Header/>
          <Box sx={{ flex: 1 }}>

      <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/downloads' element={<Download/>}></Route>
        <Route path='/resume-details' element={<Info/>}></Route>
        <Route path='/*' element={<Pnf/>}></Route>
        <Route path='/resume' element={<Resume/>}></Route>
        <Route path='/all-resumes' element={<Saved/>}></Route>
        <Route path='/resume/:id' element={<View/>}></Route>
      </Routes>
            </Box>

      <Footer/>
    </>
  )
}

export default App
