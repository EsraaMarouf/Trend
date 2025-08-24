import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Home from './Component/Home/Home';
import Movie from './Component/Movie/Movie';
import Tv from './Component/Tv/Tv';
import Coffe from './Component/Coffe/Coffe';
import Login from './Component/Auth/Login';
import Register from './Component/Auth/Register';
import {Toaster} from 'react-hot-toast';
import MovieDetails from './Component/Details/MovieDetails';
import TvDetails from './Component/Details/TvDetails';
import {jwtDecode} from 'jwt-decode';
import  {useEffect, useState } from 'react';
import Layout from './Component/Layout/Layout';

export default function App() {

  let [logindata,setLoginData]=useState(null)
 
  function saveLoginData () {
let encodedToken=localStorage.getItem("token");
let decodedToken=jwtDecode(encodedToken)
console.log (decodedToken);
setLoginData(decodedToken)
}

useEffect (() => {
  if (localStorage.getItem("token")!=null) {
saveLoginData ()
}
},[])

  
  let x=createBrowserRouter([
{path:"", element:<Layout logindata={logindata} setLoginData={setLoginData} />,children:[
{path:"home",element:<Home/>},
{path:"movie",element:<Movie/>},
{path:"moviedetails/:id",element:<MovieDetails/>},
{path:"tvdetails/:id",element:<TvDetails/>},
{path:"tv",element:<Tv/>},
{path:"coffe",element:<Coffe/>},
{index:true ,element:<Login/>},
{index:"login" ,element:<Login saveLoginData={saveLoginData}/> },

{path:"register",element:<Register/>},
]}
   ])
  return <>
  <Toaster/>
<RouterProvider router={x}></RouterProvider>
  </> 
}

