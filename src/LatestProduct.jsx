import axios from 'axios';
import React, { useEffect, useState } from 'react'

function LatestProduct() {
     let [data, setData]=useState([])
        useEffect(()=>{
            axios.get('https://dummyjson.com/products').then(res => {
        setData(res.data.products);});
        })
  return (
    <>
      <section className='bg-[#F7F7F7] py-5'>
            <div className="container mx-auto">
                <div className="flex items-center">
                <h4 className='text-2xl'>Latest Products </h4> <span className='ms-5'>View All</span>
                </div>
                <div className="grid grid-cols-5 my-4">
                    {data.map(a=>(
                        <div key={a.id} className='bg-white  border border-gray-300'>
                            <div className="p-2 h-[350px]">
                            <img src={a.thumbnail} alt="" />
                            <p>{a.title}</p>
                            <p>Nrs: {a.price}</p>
                            </div>
                            <div className='bg-red-700 p-2 text-center text-[12px] text-white hover:bg-red-200'>Add to Shopping list</div>
                        </div>
                    ))}
                </div>
            </div>
      </section>
    </>
  )
}

export default LatestProduct
