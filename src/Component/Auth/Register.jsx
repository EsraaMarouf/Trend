import axios from 'axios';
import { toast } from 'react-hot-toast';
import { useFormik } from 'formik';
import { useNavigate } from 'react-router-dom';
import * as Yup from 'yup';


export default function Register() {
  let navigate=useNavigate()

  async function registerData(values) {

    let {data}= await axios.post(`https://note-sigma-black.vercel.app/api/v1/users/signUp`,values)
console.log(data);
toast.success("Success! Welcome to login",{position:"top-right"})
navigate("/")
  }
  
    let ValidationSchema=Yup.object({

  name: Yup.string().max(15,"name should be less than 15 letter").required("name is required"),
  email:Yup.string().email('invalid email address') .required('email is required'),
  password:Yup.string().matches(/^[A-Z][a-z-0-9]{5,8}$/,"password should start with capital").required("Password is required"),
  age:Yup.string().required('age is required'),
  phone:Yup.string().matches(/^01[0125][0-9]{8}$/,"phone is invalid").required('phone is required'),
    })

  let formik=useFormik({
   initialValues:{
    name:"",
   email:"",
   password:"",
   age:"",
   phone:"",
},

ValidationSchema: ValidationSchema,
onSubmit:(values)=>registerData(values)
  })
  return <>
  <form onSubmit={formik.handleSubmit}>
<div className="form-group justify-content-end">
<label htmlFor="name" className="h3 mx-5 mb-4 text-white">Name</label>
<input type="name" id="name" name="name" 
className="form-control mx-auto w-50"
value={formik.values.name}
onChange={formik.handleChange}
/>
{formik.errors.name&&formik.touched.name?<div className='alert alert-danger'>{formik.errors.name}</div>:""}
</div>
<div className="form-group">
<label htmlFor="email" className="h3 mx-5 mb-4 text-white">E-mail</label>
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
<div className="form-group">
<label htmlFor="age" className="h3 mx-5 mb-4 text-white">Age</label>
<input type="age" id="age" name="age" 
className="form-control mx-auto w-50"
value={formik.values.age}
onChange={formik.handleChange}
/>
{formik.errors.age&&formik.touched.age?<div className='alert alert-danger'>{formik.errors.age}</div>:""}

</div>
<div className="form-group">
<label htmlFor="phone" className="h3 mx-5 mb-4 text-white">Phone</label>
<input type="phone" id="phone" name="phone" 
className="form-control mx-auto w-50"
value={formik.values.phone}
onChange={formik.handleChange}
/>
{formik.errors.phone&&formik.touched.phone?<div className='alert alert-danger'>{formik.errors.phone}</div>:""}
</div>
<div className="d-flex justify-content-center">
<button type='submit' className='btn btn-outline-info mt-5'>Register</button>
</div>
</form>
 </>
}