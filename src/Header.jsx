import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { MdOutlineShoppingCart } from "react-icons/md";
import { Link, Route, Routes } from 'react-router-dom';
import Home from './Home';
import CartView from './CartView';
import Category from './Category';
import Details from './Details';

function Header() {
    let [data, setData]=useState([])
    useEffect(()=>{
        axios.get('https://dummyjson.com/products/categories').then(res => {
    setData(res.data);});
    })
  return (
    <>
      
<header className='bg-[#C1282F] py-2'>
    <div className="container mx-auto flex justify-between items-center">
            <div className='w-[100px]'>
                <Link to="/">
                 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 131 58"><path fill="#FFF" fill-rule="evenodd" d="M45.6 40.6l-5.4 3-20-11.5-5.2 3 20.2 11.5-5.4 3.1L9.6 38.1l-4.2 2.5v-6.2l34.8-20.1 5.4 3-20 11.7 20 11.6zM5.4 22.3l24.3-14 5.4 3L5.4 28.5v-6.2zm44.3-8.8L26.8.4C26-.1 25-.1 24.2.4L1.3 13.5A3 3 0 0 0 0 15.8v26.4c0 1 .5 1.8 1.3 2.3l22.9 13.1a2.7 2.7 0 0 0 2.6 0l22.9-13.1c.8-.5 1.3-1.4 1.3-2.3V15.8c0-1-.5-1.8-1.3-2.3zM110.8 35h2.9v-3.1h-2.9v3zm13.8-10.4h-2.4V43h-2.8V31.9h-2.9v3c0 1-.3 1.6-.8 2.3-.6.5-1.3.8-2 .8h-2.9a3 3 0 0 1-2-.8c-.5-.7-.8-1.4-.8-2.3v-3c0-.8.3-1.6.8-2.2.6-.6 1.2-.9 2-.9h8.6v-4.2h-14.2V43h-2.4V24.6h-3.3v6.1c0 .9-.4 1.6-.9 2.2-.5.6-1.1.9-1.8.9H94v6.1h5.3V43H94c-.8 0-1.4-.3-2-.9-.4-.6-.7-1.3-.7-2.2V27.7H94v3h2.7v-6.1H81v3h4.2c.8 0 1.5.4 2 1 .6.6.9 1.3.9 2.1V37c0 .8-.3 1.6-.9 2.2-.5.5-1.2.8-2 .8h-2.8v-3h2.8v-6.2H81V43h-2.8v-3H74c-.8 0-1.4-.4-2-1a3 3 0 0 1-.8-2.1v-6.2c0-.8.3-1.5.8-2.1.6-.6 1.2-1 2-1h3v3.1h-3V37h4.3V24.6h-7.1V24h-3.3v18h-3V24H62v-3h3v-3a2.9 2.9 0 0 1 3-3h9c.7 0 1.4.3 2 .9.6.6 1.7 2.2 3.2 4.7H79a41 41 0 0 1-1-1.7c-.2-.2-.4-.5-.7-.6-.2-.2-.5-.3-.9-.3H68v3h3.4v.5H131v3.1h-2.8V43h-2.4V24.6h-1.2z"></path></svg>
           </Link> </div>
            <form action="">
                <input type="text" name="" className="bg-[#fff] p-2 rounded md:w-[600px]" placeholder='ENter Search product Here ...' />
            </form>
            <div className='relative'>
                <Link to="/cart">
                <MdOutlineShoppingCart className='text-white text-3xl' />
                <span className='absolute -top-[10px]  -right-[10px] bg-white w-[15px] h-[15px] text-[12px] text-center '>0</span>
           </Link>
            </div>
    </div>
</header>
<nav className='shadow py-3'>
    <div className="container mx-auto">
        <ul className='flex gap-5 justify-between'>
            {data.slice(0,11).map(a=>(
<li key={a.slug}><Link to={`/category/${a.slug}`}>{a.name}</Link></li>
            ))}
            
        </ul>
    </div>
</nav>

<Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/cart" element={<CartView/>}/>
     <Route path="/category/:cid/" element={<Category/>}/>
     <Route path="/details/:id/" element={<Details/>}/>
</Routes>

 



    </>
  )
}

export default Header
