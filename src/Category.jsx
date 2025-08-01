import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom';


function Category() {
    let {cid}=useParams()
     let [data, setData]=useState([])
            useEffect(()=>{
                axios.get(`https://dummyjson.com/products/category/${cid}`).then(res => {
            setData(res.data.products);});
            })
  return (
    <div>
      <section className='bg-[#F7F7F7] py-5'>
            <div className="container mx-auto">
                <div className="flex items-center">
                <h4 className='text-2xl uppercase'>Latest Products of {cid} </h4>  
                </div>
                <div className="grid grid-cols-5 my-4">
                    {data.map(a=>(
                        <div key={a.id} className='bg-white  border border-gray-300'>
                            <div className="p-2 h-[350px]">
                           <Link to={`/details/${a.id}`}> <img src={a.thumbnail} alt="" /></Link>
                            <p>{a.title}</p>
                            <p>Nrs: {a.price}</p>
                            </div>
                            <div className='bg-red-700 p-2 text-center text-[12px] text-white hover:bg-red-200'>Add to Shopping list</div>
                        </div>
                    ))}
                </div>
            </div>
      </section>
    </div>
  )
}

export default Category
