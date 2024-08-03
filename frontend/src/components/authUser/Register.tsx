import React,{useState} from 'react'
import Logo from '@/assets/images/logos/logo.png'
import {Link} from 'react-router-dom'
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import './auth.scss'
export const Register = ({isRegisterActive,setIsRegisterActive}) => { 
  const [user, setUser] = useState({ 
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
console.log(user)
  const closeRegister = ()=>{
    setIsRegisterActive(false)
  }

  // const handleChange = (e) => {
  //   setUser((prevUser) => ({
  //     ...prevUser,
  //     [e.target.name]: e.target.value,
  //   }));
  // };
  const validationSchema = Yup.object({
    name: Yup.string().required('Name is required'),
    email: Yup.string().email('Invalid email format').required('Email is required'),
    password: Yup.string()
    .min(8, 'Password must be at least 8 characters')
    .matches(/[!@#$%^&*(),.?":{}|<>]/, 'Password must contain at least one special character')
    .matches(/\d/, 'Password must contain at least one digit')
    .required('Password is required'),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref('password'), null], 'Passwords must match')
      .required('Confirm Password is required'),
  });
  const onSubmit = (values) => {
    console.log('User submitted: ', values);
  };
  return (
    <div className={isRegisterActive ? 'open auth' : 'auth close '}>
      <div className="overlay">
        <div className="authContent">
          <div className="authTop flex justify-between items-center desktop:h-auto xs:h-16 xs:bg-white  xs:w-full">
            <h2 className="text-2xl font-semibold">Register</h2>         
            
          </div>
          <div className="authItem">
            <div className="logo flex justify-center flex-row">
              <Link to="/">
                <img src={Logo} alt="logo" className="w-60 h-auto" />
              </Link>
              
            </div>
          
            
            
            <div className="px-7 formAuth flex flex-col justify-center pt-9">
              <div className='formAuth-title'>
                <h3 className='text-2xl font-bold mb-2.5'>Register</h3>
                <p>Have Fun With Question Game</p>
              </div>
              <button className="btn mb-4 middle none font-sans center disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none py-3 border border-blue-500 hover:opacity-75 focus:ring focus:ring-blue-200 active:opacity-[0.85] mr-3 text-center text-black rounded-none text-[18px] font-normal bg-transparent normal-case shadow-none hover:shadow-none hover:transform-none flex transition ease duration-300 px-0 border-b-[1px] border-t-0 border-r-0 border-l-0 border-b-transparent hover:border-b-[1px] hover:border-tertiary active:border-black focus:border-0 hover:box-border" >
                <span className="text-sm font-bold">you have an account ?</span>
              </button>
              <Formik
                initialValues={user}
                validationSchema={validationSchema}
                onSubmit={onSubmit}
              >
                {() => (
                  <Form className='form'>
                    <div className="my-4" >
                      <Field  type="text" name="name" placeholder="name" className="peer w-full h-full bg-white font-sans font-normal outline outline-0 focus:outline-0 disabled:bg-blue-gray-50 disabled:border-0 transition-all placeholder-shown:border placeholder-shown:border-blue-gray-200 placeholder-shown:border-t-blue-gray-200 border focus:border-2 border-t-transparent focus:border-t-transparent text-sm px-3 py-2.5 rounded-[7px] border-blue-gray-200 focus:border-blue-500 focus:ring-0 focus:border-tertiary bg-[#fff]" />
                      <ErrorMessage name="name" component="h4" className="error" />
                    </div>
                    <div className="my-4">
                      <Field  type="email" name="email" placeholder="email" className="peer w-full h-full bg-white font-sans font-normal outline outline-0 focus:outline-0 disabled:bg-blue-gray-50 disabled:border-0 transition-all placeholder-shown:border placeholder-shown:border-blue-gray-200 placeholder-shown:border-t-blue-gray-200 border focus:border-2 border-t-transparent focus:border-t-transparent text-sm px-3 py-2.5 rounded-[7px] border-blue-gray-200 focus:border-blue-500 focus:ring-0 focus:border-tertiary bg-[#fff]" />
                      <ErrorMessage name="email" component="h4" className="error" />
                    </div>
                    <div className="my-4">
                      <Field  type="password" name="password" placeholder="password" className="peer w-full h-full bg-white font-sans font-normal outline outline-0 focus:outline-0 disabled:bg-blue-gray-50 disabled:border-0 transition-all placeholder-shown:border placeholder-shown:border-blue-gray-200 placeholder-shown:border-t-blue-gray-200 border focus:border-2 border-t-transparent focus:border-t-transparent text-sm px-3 py-2.5 rounded-[7px] border-blue-gray-200 focus:border-blue-500 focus:ring-0 focus:border-tertiary bg-[#fff]" />
                      <ErrorMessage name="password" component="h4" className="error" />
                    </div>
                    <div className="my-4">
                      <Field type="password" name="confirmPassword" placeholder="confirmPassword" className="peer w-full h-full bg-white font-sans font-normal outline outline-0 focus:outline-0 disabled:bg-blue-gray-50 disabled:border-0 transition-all placeholder-shown:border placeholder-shown:border-blue-gray-200 placeholder-shown:border-t-blue-gray-200 border focus:border-2 border-t-transparent focus:border-t-transparent text-sm px-3 py-2.5 rounded-[7px] border-blue-gray-200 focus:border-blue-500 focus:ring-0 focus:border-tertiary bg-[#fff]" />
                      <ErrorMessage name="confirmPassword" component="h4" className="error" />
                    </div>
                    <button type="submit" className="middle none font-sans center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none py-3 px-6 border border-blue-500 focus:ring-blue-200 active:opacity-[0.85] mr-3 text-center text-white text-[18px] font-normal normal-case hover:shadow-none rounded-full hover:opacity-1 focus:ring-0 w-full btn-submit">Submit</button>
                  </Form>
                )}
              </Formik>
            </div>
          </div>
          <svg className="closeBtn h-6 w-6 text-blue-500" onClick={closeRegister} style={{cursor:'pointer'}}   fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
        </div>

      </div>
    </div>
  )
}
