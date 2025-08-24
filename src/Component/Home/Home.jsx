import React from 'react'
import { Link } from 'react-router-dom'
 
export default function Home() {
  return <>
    <div className='homebg'>
  <h3 className='pt-5 text-white text-center text-larger'></h3>
  <h1 className='pt-5 text-white text-center text-larger'>All trendy movies and tv you can navigate on our plateform</h1>
  <div className='d-flex justify-content-center'>
<Link to="/register">
  <button lin type='submit' className='btn btn-outline-info border-5 border-solid mb-5 me-3 mt-5'>Register now</button>
  </Link>
</div>

</div>
  </>
}
