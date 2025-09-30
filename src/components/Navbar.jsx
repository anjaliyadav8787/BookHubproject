import React, { useState,useContext } from 'react'
import { MdMenu, MdMenuBook } from 'react-icons/md'
// import { FaBook } from 'react-icons/fa'
import { MdArrowDropDown } from 'react-icons/md'
import { Link } from 'react-router-dom'
// import logo from '../assets/logo-dark.png'
import {FaSearch} from 'react-icons/fa'
import { IoCartOutline } from 'react-icons/io5'
import { MdPerson } from 'react-icons/md'
import CartContext from '../context/CartContext'
import SearchContext from "../context/SearchContext";

const Navbar = ({setFilter}) => {
    const[dropdown,setdropdown]=useState(false)
    const [language,setlanguage]=useState(false)
  const { cartdataArr } = useContext(CartContext)
const { searchText, setSearchText } = useContext(SearchContext);
const [mobileMenu,setMobileMenu]=useState(false)
  return (
    <div className=' '>
      <div className='flex items-center justify-around h-[100px] mt-5 sticky z-50  '>
        <div className='   '>
          <h1 className='text-3xl font-bold'>Books <span className='text-orange-400'>Stores</span></h1>
           {/* <img src={logo} className='h-[50px]' alt="" /> */}
       </div>
        <input className='lg:w-[550px] w-[300px] h-13  bg-gray-300 placeholder:px-3 placeholder:text-[18px] placeholder:font-semibold relative ' type="text" placeholder='Type To Search.....' value={searchText} onChange={(e) => setSearchText(e.target.value)} /> 
        <FaSearch className="text-gray-500 absolute right-[30%] lg:right-[32%] " size={20} />
        <div className='flex relative'>
        <h1 className='text-[18px] font-semibold'>Language</h1>
       <MdArrowDropDown size={30} className="cursor-pointer ml-1 " onClick={(e) => { e.preventDefault(); setlanguage(!language); 
      }} />  

     { language && <ul className=' absolute right-[1%] w-[150px] text-center bg-black text-white text-[20px] font-semibold  top-[100%] '>
                    <li className='border-b-1 border-gray-300'><Link>hindi</Link></li>
                    <li className=' border-b-1 border-gray-300 '><Link>english</Link></li>
                    <li><Link>Chinese</Link></li>
                    </ul>                
}  
    </div>
      </div>
 <div className='flex justify-between w-[100%] h-[80px] bg-teal-600 px-[100px] lg:sticky relative z-50 top-0 mt-15  '>
<div className='flex gap-5  '>
  <div className='flex items-center'>     
         <h1 className='text-[30px]'> <span className=' font-bold '>Books</span><span className='text-orange-400 font-bold '>Hub</span>
           </h1>
            </div>
        </div>  
        {/* mobile Hamburger Icon*/}
   <div className='absolute right-20 top-1/2 -translate-y-1/2 lg:hidden '>
   <MdMenu size={35} onClick={() => setMobileMenu(!mobileMenu)} className="cursor-pointer text-white" />
  </div>
        <ul className='lg:flex items-center text-[20px] gap-10 hidden '>
            <li><Link to={'/'} className='font-semibold text-black'>Home</Link></li>
        <li className='relative '><Link to={'/browse'} className='flex items-center text-black text-[20px]'> <span className='font-semibold'>Browse</span><MdArrowDropDown
            size={30} className="cursor-pointer ml-1" onClick={(e) => { e.preventDefault(); setdropdown(!dropdown); 
      }}
    /> </Link></li>
 <Link to={'/cart'} className="relative">
  <IoCartOutline className='text-black text-2xl font-bold flex items-center mt-2 sm:text-[30px] md:text-[35px] lg:text-[40px]' />
  {cartdataArr && cartdataArr.length > 0 && (
    <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
      {cartdataArr.length}
    </span>
  )}
</Link>
 <div className='h-10 w-10 rounded-full border-2 border-red-600 flex items-center justify-center '> <Link to={'/form'} ><MdPerson size={30} color="yellow" /></Link>  </div>
</ul>
          { dropdown && <ul className=' absolute right-55 w-[120px] py-3 text-center bg-black rounded-[8px] text-white text-[20px] font-semibold top-[70%] cursor-pointer '>
                    <li className='border-b-1 border-gray-300 text-[15px]'  onClick={() => setFilter("Trending books")}>Trending books</li>
                    <li className=' border-b-1 border-gray-300 text-[15px] ' onClick={() => setFilter("Classic book")}>Classic book</li>
                    {/* <li><Link>math</Link></li> */}
                    </ul>                
}

{mobileMenu && (
          <ul className='absolute top-[90px] right-0 w-[30%]  bg-black flex flex-col text-white text-[20px] font-semibold px-20  '>
            <li className='border-b border-gray-300 p-3 text-[25px] '><Link to='/'>Home</Link></li>
            <li className='border-b border-white p-3 text-[25px] '><Link to='/browse'>Browse</Link></li>
            <li className='border-b border-gray-300 p-3 text-[25px] '><Link to='/cart'>Cart</Link></li>
          </ul> 
        )}


        </div>
    </div>
  )
}

export default Navbar