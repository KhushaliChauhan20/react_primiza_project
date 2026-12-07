import { Routes, Route } from 'react-router-dom'
import './App.css'
import Navbar from './Navbar'
import About from './pages/About.jsx'
import Home from './pages/Home.jsx'
import Blog from './pages/Blog.jsx'
import Contact from './pages/Contact.jsx'
import HomeStorage from './pages/HomeStorage.jsx'
import Footer from './pages/Footer.jsx'
import PlasticStorageBox from './pages/PlasticStorageBox.jsx'


function App() {
  return (
    <>

      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about-us' element={<About />} />
        <Route path='/blog' element={<Blog />} />
        <Route path='/contact-us' element={<Contact />} />
        <Route path='/home-storage' element={<HomeStorage />} />
        <Route path="/plastic-storage-box" element={<PlasticStorageBox />}
        />
      </Routes>
      <Footer />
    </>
  )
}

export default App
