import React from 'react'
import { useSelector } from 'react-redux'
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup'
export const Security = () => {
  const user = useSelector(state=>state.userAuth.user )
  console.log(user)
  const validationSchema = Yup.object({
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
    <div className='security  pl-4 md:pt-8' style={{width:'100%'}}>
      <h3 className='  pb-6' style={{color:'rgba(33, 99, 200, 0.85)',fontSize:'16px'}}>Security</h3>
      <div className="security_content flex  flex-col items-end  pb-8">
        <input className='p-2 p-4 mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-sm shadow-sm placeholder-slate-400' type='email' value={user.email} disabled style={{width:'100%',backgroundColor:'#eee',borderRadius:'10px',color: '#afafaf'}} />
        <button className=" mt-3 text-sm  transition hover:border-b border-solid hover:text-slate-600 " style={{borderColor: 'rgb(33, 99, 200, 0.85)',width:'85px',display:'block'}}>Send E-mail</button>
      </div>

      <h3 className='  pb-6' style={{color:'rgba(33, 99, 200, 0.85)',fontSize:'16px'}}>Change Password</h3>
      <Formik
                initialValues={user}
                validationSchema={validationSchema}
                onSubmit={onSubmit}
              >
                {() => (
                  <Form className='form flex flex-col items-end' >
                    <div className="my-4" style={{width:'100%'}}>
                      <Field  type="password" name="password" placeholder="password" className="p-4 mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-sm shadow-sm placeholder-slate-400
                        focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500
                        disabled:bg-slate-50 disabled:text-slate-500 disabled:border-slate-200 disabled:shadow-none
                        invalid:border-pink-500 invalid:text-pink-600
                        focus:invalid:border-pink-500 focus:invalid:ring-pink-500" 
                        style={{width:'100%',backgroundColor:'#eee',borderRadius:'10px'}} 
                      />
                      <ErrorMessage name="password" component="h4" className="error text-red-600 font-bold my-2.5 text-sm" />
                    </div>
                    <div className="my-4" style={{width:'100%'}}>
                      <Field type="password" name="confirmPassword" placeholder="confirmPassword" className="p-4 mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-sm shadow-sm placeholder-slate-400
                        focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500
                        disabled:bg-slate-50 disabled:text-slate-500 disabled:border-slate-200 disabled:shadow-none
                        invalid:border-pink-500 invalid:text-pink-600
                        focus:invalid:border-pink-500 focus:invalid:ring-pink-500" 
                        style={{width:'100%',backgroundColor:'#eee',borderRadius:'10px'}} 
                      />
                      <ErrorMessage name="confirmPassword" component="h4" className="error text-red-600 font-bold my-2.5 text-sm" />
                    </div>
                    <button type="submit" className=" text-sm  transition hover:border-b border-solid hover:text-slate-600 " style={{borderColor: 'rgb(33, 99, 200, 0.85)',width:'120px',display:'block'}}>Change Password</button>
                  </Form>
                )}
              </Formik>
    </div>
  )
}
