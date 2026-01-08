import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import { Routes, Route } from 'react-router'
import Header from './components/Header'
import Accueil from './pages/Accueil/Accueil'
import Formations from './pages/Formations'
import FormationDetail from './pages/FormationDetail'
import About from './pages/About'
import { Toaster, toast } from 'sonner'


function App() {


  return (
    <>
      <Header />
      <main>
        <Toaster />
        <Routes>
          <Route path="/" element={<Accueil />} />
          <Route path="/formation" element={<Formations />} />
          <Route path="/formation/:id" element={<FormationDetail />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
    </>
  )
}

export default App
