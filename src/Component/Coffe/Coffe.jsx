import React, { useEffect, useState } from 'react'
import axios from 'axios';

export default function Coffe() {
const [coffeTrend, setCoffeTrend]=useState([]);
async function TrendCoffe() {

 let {data}= await  axios.get(`https://api.sampleapis.com/coffee/hot`)
console.log(data);
setCoffeTrend(data)
}
useEffect(() => {
  TrendCoffe()
} , [])  

  return <>
  <div className="container">
<div className="row">
  <div className="col-md-4"></div>
  <div className="col-md-4 text-white">
    <hr/>
    <h1 className='text-center'>Top 20 Coffes</h1>
    <hr/>
</div>
<div className="col-md-4"></div>
</div>
  </div>
  <div className="container">
    <div className="row">
      {coffeTrend.map((item)=> <div className="col-md-3 text-white text-center" key={item.id}>
                <div className="position-relative">
        <img src={item.image} className='w-100 border-solid rounded-5' alt="" />
         <div className="imglayer">
        <div className="imginfo">
          <h6> {item.title}</h6>
        </div>
        </div>
       {item.vote_average? <div className='p-2 position-absolute end-0 top-0 text-white bg-secondary'> {item.vote_average?.toFixed(2)} </div>:""}
        </div>
        <h4 className='mt-3'> {item.title} </h4>
     </div> )}
    </div>
  </div>
  </>
 
}