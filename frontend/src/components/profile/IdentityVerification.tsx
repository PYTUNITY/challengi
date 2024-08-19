import React from 'react'

export const IdentityVerification = () => {
  return (
    <div className='pt-4'>
        <h3 className='text-xl font-semibold mb-2'>Identity Verification</h3>

       <p className='text-md mb-5'> Please use the button below to complete your identity verification verification.</p>
       <button className='middle none font-sans center transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none py-3 px-6 border border-blue-500 focus:ring focus:ring-blue-200 active:opacity-[0.85] mr-3 text-center text-white text-[18px] font-normal normal-case rounded-full shadow-none hover:shadow-none bg-transparent hover:opacity-1 css-1i20925'> <span className='text-black'>Verify</span> </button>
    </div>
  )
}
