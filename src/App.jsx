import { Link, Routes, Route } from 'react-router'
import './App.css'
import SendForm from './components/SendForm.jsx'
import Home from './components/HomePage.jsx'
import Login from './components/LoginPage.jsx'
import Register from './components/RegisterPage.jsx'
import NotFound from './components/NotFoundPage.jsx'
import Navbar from './components/Navbar.jsx'

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home><SendForm /></Home>} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}

export default App
