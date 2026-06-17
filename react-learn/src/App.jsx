import React from 'react'
import Sample from './components/Sample'
import Fah from './components/Fah'
import ParentComp from './components/ParentComp'
import Counter from './components/Counter'
import UseEffectexample from './components/UseEffectExample'
import SamForm from './SamForm'
import ArrayTask from './components/ArrayTask'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import HomePage from './components/HomePage'
import AboutPage from './components/AboutPage'
import Contact from './components/Contact'


const App = () => {
  return (
<>
<BrowserRouter>
    <nav>
      link to <Link to="/">Home</Link>
      link to <Link to="/about">About</Link>
      link to <Link to="/contact">Contact</Link>
    </nav>

  <Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/about" element={<AboutPage />} />
    <Route path="/contact" element={<Contact />} />
  </Routes>
</BrowserRouter>
</>
  )
}

export default App