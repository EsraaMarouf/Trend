import axios from 'axios'
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom'


export default function TvDetails() {
  let {id}=useParams();
const [detailstv, setDetailsTv]=useState({});
async function TrendTvDetails(id) {
 let {data}=await  axios.get(`https://api.themoviedb.org/3/tv/${id}?api_key=44ee5523e457e74020effc2bddc4592e`)
console.log(data);
setDetailsTv(data)
}
useEffect(() => {
TrendTvDetails(id)
}, [])

return <>
<div className="container">
<div className="row">
    <div className="col-md-3">
     <img src={'https://image.tmdb.org/t/p/w500/'+ detailstv.poster_path} className='py-4 w-100  rounded-5' alt="" />
    </div>
    <div className="col-md-9 text-white">
        <h1>Title: {detailstv.name}</h1>
        <ul className='list-unstyled d-flex'>{detailstv.genres?.map(genres=> <div key={detailstv.id}className='bg-secondary p-2 mx-2 rounded-2'>{genres.name} </div>)}</ul>
        <p>Tagline: {detailstv.tagline}</p>
        <p>Popularity: {detailstv.popularity}</p>
        <p>Release date: {detailstv.first_air_date}</p>
        <p >Vote: {detailstv.vote_average}</p>
        <p>Vote count: {detailstv.vote_count}</p>
        <p>Overview:{detailstv.overview}</p>
    </div>
</div>
</div>
</>
}
