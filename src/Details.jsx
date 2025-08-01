import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';

function Details() {
    let {id}=useParams()
     let [data, setData]=useState([])
        useEffect(()=>{
            axios.get(`https://dummyjson.com/products/${id}`).then(res => {
        setData(res.data);});
        }, [id])
  return (
    <div>
      <div className="container mx-auto py-4">
            <h2 className='text-3xl font-bold'>Product of {data.title}</h2>
      </div>
    </div>
  )
}

export default Details
