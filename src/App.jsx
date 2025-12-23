import './App.css'
import { Routes, Route } from 'react-router-dom'
import Home from './component/Home.jsx'
import About from './component/About.jsx'
import Contact from './component/Contact.jsx'
import Navbar from './component/Navbar.jsx'

function App() {
  

  return (
    <>
       <Navbar />
       {/* <div>
        <img src="too.jpg" alt="" />
       </div> */}
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
      </Routes>
   
     
    </>
  )
}

export default App
