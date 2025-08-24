import axios from 'axios';
import { toast } from 'react-hot-toast';
import { useFormik } from 'formik';
import { useNavigate } from 'react-router-dom';
import * as Yup from 'yup';


export default function Login({saveLoginData} ) {

  let navigate=useNavigate()

    async function loginData(values) {

    let {data}= await axios.post(`https://note-sigma-black.vercel.app/api/v1/users/signIn`,values)
console.log(data);
toast.success("Login Successfully",{position:"top-right"})
localStorage.setItem("token",data.token)
saveLoginData;
navigate("/home")
  }

  let ValidationSchema=Yup.object({
email:Yup.string().email('invalid email address') .required('email is required'),
password:Yup.string().matches(/^[A-Z][a-z-0-9]{5,8}$/,"password should start with capital").required("Password is required"),

  }) 
  let formik=useFormik({
   initialValues:{
   email:"",
   password:"",
},
ValidationSchema: ValidationSchema,
onSubmit:(values)=> loginData(values)
  })
  return <>

  <form onSubmit={formik.handleSubmit}>
<div className="form-group">
<label htmlFor="email" className="h3 mx-5 mb-4 text-white">Email</label>
<input type="email" id="email" name="email" 
className="form-control mx-auto w-50"
value={formik.values.email}
onChange={formik.handleChange}
/>
{formik.errors.email&&formik.touched.email?<div className='alert alert-danger'>{formik.errors.email}</div>:""}
</div>
<div className="form-group">
<label htmlFor="password" className="h3 mx-5 mb-4 text-white">Password</label>
<input type="password" id="password" name="password" 
className="form-control mx-auto w-50"
value={formik.values.password}
onChange={formik.handleChange}
/>
{formik.errors.password&&formik.touched.password?<div className='alert alert-danger'>{formik.errors.password}</div>:""}
</div>
<div className="d-flex justify-content-center">
<button type='submit' className='btn btn-outline-info mt-5'>Login</button>
</div>
 </form>
 </>
}
