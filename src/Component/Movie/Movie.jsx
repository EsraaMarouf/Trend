import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom';

export default function Movie() {
const [movieTrend, setMovietrend]=useState ([]);
async function TrendMovie() {
 let {data}=await  axios.get(`https://api.themoviedb.org/3/trending/movie/day?api_key=44ee5523e457e74020effc2bddc4592e`)
console.log(data.results);
setMovietrend(data.results)
}
useEffect(() => { TrendMovie()
} , [])

  return <>
  <div className="container">
<div className="row">
  <div className="col-md-4"></div>
  <div className="col-md-4 text-white">
    <hr/>
    <h1 className='text-center'>Top 20 Movies</h1>
    <hr/>
</div>
<div className="col-md-4"></div>
</div>
  </div>
  <div className="container">
    <div className="row">
      {movieTrend.map((item)=> <div className="col-md-3 text-white text-center" key={item.id}>
        <Link to={`/moviedetails/${item.id}`} className='text-decoration-none text-white'>
        <div className="position-relative">
        <img src={'https://image.tmdb.org/t/p/w500/'+item.poster_path} className='w-100 border-solid rounded-5' alt="" />
        <div className="imglayer">
        <div className="imginfo">
          <h6> {item.title}</h6>
        </div>
        </div>
       {item.vote_average? <div className='p-2 position-absolute end-0 top-0 text-white bg-secondary'> {item.vote_average?.toFixed(2)} </div>:""}
        </div>
        <h4 className='mt-3'> {item.title} </h4>
        </Link> 
     </div> )}
    </div>
  </div>
  </>
}
