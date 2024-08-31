import React, { useState } from 'react'
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
export const VerificationForm = () => {
    const user = {
        firstName: '',
        lastName: '',
        date: '',
        country: '',
        address1: '',
        address2: '',
        cityCode: '',
        postalCode: '',
        stateProvince: '',
        gender: ''
      };
    
      const validationSchema = Yup.object({
        firstName: Yup.string()
          .max(15, 'Must be 15 characters or less')
          .required('Required'),
        lastName: Yup.string()
          .max(20, 'Must be 20 characters or less')
          .required('Required'),
        date: Yup.date().required('Required'),
        country: Yup.string().required('Required'),
        address1: Yup.string().required('Required'),
        address2: Yup.string(),
        cityCode: Yup.string().required('Required'),
        postalCode: Yup.string()
          .matches(/^[0-9]{5}$/, 'Must be exactly 5 digits')
          .required('Required'),
        stateProvince: Yup.string().required('Required'),
        gender: Yup.string().required('Required'),
      });
    
      const onSubmit = (values) => {
        console.log('Form Data Submitted:', values);
      };
  return (
    <Formik
      initialValues={user}
      validationSchema={validationSchema}
      onSubmit={onSubmit}
    >
      {() => (
        <Form className="form">
          <div className="my-4">
            <Field
              type="text"
              name="firstName"
              placeholder="First Name"
              className="peer w-full h-full bg-white font-sans font-normal outline outline-0 focus:outline-0 transition-all placeholder-shown:border border text-sm px-3 py-2.5 rounded-[7px] border-blue-gray-200 focus:border-blue-500 focus:ring-0 bg-[#fff]"
            />
            <ErrorMessage name="firstName" component="h4" className="error" />
          </div>

          <div className="my-4">
            <Field
              type="text"
              name="lastName"
              placeholder="Last Name"
              className="peer w-full h-full bg-white font-sans font-normal outline outline-0 focus:outline-0 transition-all placeholder-shown:border border text-sm px-3 py-2.5 rounded-[7px] border-blue-gray-200 focus:border-blue-500 focus:ring-0 bg-[#fff]"
            />
            <ErrorMessage name="lastName" component="h4" className="error" />
          </div>

          <div className="my-4">
            <Field
              type="date"
              name="date"
              className="peer w-full h-full bg-white font-sans font-normal outline outline-0 focus:outline-0 transition-all placeholder-shown:border border text-sm px-3 py-2.5 rounded-[7px] border-blue-gray-200 focus:border-blue-500 focus:ring-0 bg-[#fff]"
            />
            <ErrorMessage name="date" component="h4" className="error" />
          </div>

          <div className="my-4">
            <Field
              as="select"
              name="country"
              className="peer w-full h-full bg-white font-sans font-normal outline outline-0 focus:outline-0 transition-all placeholder-shown:border border text-sm px-3 py-2.5 rounded-[7px] border-blue-gray-200 focus:border-blue-500 focus:ring-0 bg-[#fff]"
            >
              <option value="">Select Country</option>
              <option value="USA">USA</option>
              <option value="Canada">Canada</option>
              <option value="UK">UK</option>
            </Field>
            <ErrorMessage name="country" component="h4" className="error" />
          </div>

          <div className="my-4">
            <Field
              type="text"
              name="address1"
              placeholder="Address Line 1"
              className="peer w-full h-full bg-white font-sans font-normal outline outline-0 focus:outline-0 transition-all placeholder-shown:border border text-sm px-3 py-2.5 rounded-[7px] border-blue-gray-200 focus:border-blue-500 focus:ring-0 bg-[#fff]"
            />
            <ErrorMessage name="address1" component="h4" className="error" />
          </div>

          <div className="my-4">
            <Field
              type="text"
              name="address2"
              placeholder="Address Line 2"
              className="peer w-full h-full bg-white font-sans font-normal outline outline-0 focus:outline-0 transition-all placeholder-shown:border border text-sm px-3 py-2.5 rounded-[7px] border-blue-gray-200 focus:border-blue-500 focus:ring-0 bg-[#fff]"
            />
            <ErrorMessage name="address2" component="h4" className="error" />
          </div>

          <div className="my-4">
            <Field
              type="text"
              name="cityCode"
              placeholder="City Code"
              className="peer w-full h-full bg-white font-sans font-normal outline outline-0 focus:outline-0 transition-all placeholder-shown:border border text-sm px-3 py-2.5 rounded-[7px] border-blue-gray-200 focus:border-blue-500 focus:ring-0 bg-[#fff]"
            />
            <ErrorMessage name="cityCode" component="h4" className="error" />
          </div>

          <div className="my-4">
            <Field
              type="text"
              name="postalCode"
              placeholder="Postal Code"
              className="peer w-full h-full bg-white font-sans font-normal outline outline-0 focus:outline-0 transition-all placeholder-shown:border border text-sm px-3 py-2.5 rounded-[7px] border-blue-gray-200 focus:border-blue-500 focus:ring-0 bg-[#fff]"
            />
            <ErrorMessage name="postalCode" component="h4" className="error" />
          </div>

          <div className="my-4">
            <Field
              type="text"
              name="stateProvince"
              placeholder="State/Province"
              className="peer w-full h-full bg-white font-sans font-normal outline outline-0 focus:outline-0 transition-all placeholder-shown:border border text-sm px-3 py-2.5 rounded-[7px] border-blue-gray-200 focus:border-blue-500 focus:ring-0 bg-[#fff]"
            />
            <ErrorMessage name="stateProvince" component="h4" className="error" />
          </div>

          <div className="my-4">
            <div className="flex items-center space-x-4">
              <label>
                <Field
                  type="radio"
                  name="gender"
                  value="male"
                  className="mr-2"
                />
                Male
              </label>
              <label>
                <Field
                  type="radio"
                  name="gender"
                  value="female"
                  className="mr-2"
                />
                Female
              </label>
            </div>
            <ErrorMessage name="gender" component="h4" className="error" />
          </div>

          <button
            type="submit"
            className="middle none font-sans center transition-all disabled:opacity-50 py-3 px-6 border border-blue-500 focus:ring-blue-200 active:opacity-[0.85] text-center text-white text-[18px] font-normal rounded-full w-full btn-submit"
          >
            Submit
          </button>
        </Form>
      )}
    </Formik>
  )
}
