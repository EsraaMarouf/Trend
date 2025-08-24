import axios from 'axios'
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom'


export default function MovieDetails() {
  let {id}=useParams();
const [detailsmovie, setDetailsMovie]=useState({});
async function TrendMovieDetails(id) {
 let {data}=await  axios.get(`https://api.themoviedb.org/3/movie/${id}?api_key=44ee5523e457e74020effc2bddc4592e`)
console.log(data);
setDetailsMovie(data)
}
useEffect(() => {
TrendMovieDetails(id)
}, [])

return <>
<div className="container">
<div className="row">
    <div className="col-md-3">
     <img src={'https://image.tmdb.org/t/p/w500/'+detailsmovie.poster_path} className='py-4 w-100  rounded-5' alt="" />
    </div>
    <div className="col-md-9 text-white">
        <h1>Title: {detailsmovie.title}</h1>
        <ul className='list-unstyled d-flex'>{detailsmovie.genres?.map(genres=> <div key={detailsmovie.id}className='bg-secondary p-2 mx-2 rounded-2'>{genres.name} </div>)}</ul>
        <p>Tagline: {detailsmovie?.tagline}</p>
        <p>Popularity: {detailsmovie?.popularity}</p>
        <p>Release date: {detailsmovie?.release_date}</p>
        <p >Vote: {detailsmovie?.vote_average}</p>
        <p>Vote count: {detailsmovie?.vote_count}</p>
        <p>Overview:{detailsmovie?.overview}</p>
    </div>
</div>
</div>
</>
}
