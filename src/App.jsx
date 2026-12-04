import {Routes, Route } from 'react-router-dom'
import './App.css'
import Navbar from './Navbar'
import About from './pages/About.jsx'
import Home from './pages/Home.jsx'
import Blog from './pages/Blog.jsx'
import Contact from './pages/Contact.jsx'
import Footer from './pages/Footer.jsx'


function App() {
  return (
    <>

    <Navbar />
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/about-us' element={<About/>} />
      <Route path='/blog' element={<Blog />} />
      <Route path='/contact-us' element={<Contact />} />
    </Routes>
    <Footer />
    </>
  )
}

export default App
