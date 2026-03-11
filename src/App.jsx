
import { Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './Pages/Home'
import Cart from './Pages/Cart'
import Wishlist from './Pages/Wishlist'
import View from './Pages/View'
import Footer from './Components/Footer'
import Header from './Components/Header'


function App() {


  return (
    <>
      
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/cart' element={<Cart/>} />
        <Route path='/wishlist' element={<Wishlist/>} />
        <Route path='/view/:id' element={<View/>} />
        {/* {requesting a invalid url redirect to home} */}
        <Route path='/*' element={<Navigate to={'/'}/>} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
