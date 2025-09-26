
import { BrowserRouter, Route,Routes } from 'react-router-dom'
import './App.css'

import Home from './pages/Home'
import Navbar from './components/Navbar'
// import Mybook from './pages/Mybook'
import Browse from './pages/Browse'
import ExploreMore from './pages/ExploreMore'
import UserProfile from './pages/UserProfile'
import Cart from './pages/Cart'
import Login from './pages/Login'
import Footer from './pages/Footer'
import { useState } from 'react'
import BuyNow from './pages/BuyNow'

function App() {
  const [filter,setFilter]=useState("Trending books");
 
  return (
    <>
     <BrowserRouter>
    <Navbar setFilter={setFilter} />

     <Routes>
      <Route path='/' element={<Home/>}/>
      {/* <Route path='/mybook' element={<Mybook/>}/> */}
      <Route path='/browse' element={<Browse filter={filter} />}/>
      <Route path="/explore/:id" element={<ExploreMore/>}/>
      <Route path='/form' element={<UserProfile/>}/>
      <Route path='/cart' element={<Cart/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/buynow' element={<BuyNow/>}/>

     </Routes>
      <Footer/>

     </BrowserRouter>  
    </>
  )
}

export default App
