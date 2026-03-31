import React from 'react'
import image1 from '../assets/633f1611fba4cf55c3b6fe95_eco-label.svg'
import logo from '../assets/logo.png'

const Footer = () => {
  return (
    <div className=" px-6 md:px-20 py-12 mt-10">

      <div className="grid grid-cols-1 md:grid-cols-4 gap-10">


        <div>
          <img className="w-[110px]" src={image1} alt="" />
          <p
            style={{ lineHeight: '1.5' }}
            className="text-[#58595D] text-sm mt-5"
          >
            Our paper is sourced from FSC-certified <br />
            mills. We plant enough trees to more than <br />
            double our paper usage.
          </p>
        </div>


        <div>
          <h2 style={{ letterSpacing: '1.3px', fontSize: '13px' }} className="font-bold text-[#2E2F35] mb-4">COMPANY</h2>
          <div className="flex flex-col gap-2 text-[#58595D] text-sm">
            <span>About us</span>
            <span className='mt-3'>Partner program</span>
            <span className='mt-3'>Career</span>
            <span className='mt-3'>Contact us</span>
            <span className='mt-3'>Privacy Policy</span>
          </div>
        </div>


        <div>

          <div className="flex flex-col gap-2 text-[#58595D] text-sm">
            <span className='mt-8'>Pricing</span>
            <span className='mt-3'>Reviews</span>
            <span className='mt-3'>Direct Mail Academy</span>
            <span className='mt-3'>Success stories</span>
            <span className='mt-3'>Terms & conditions</span>
          </div>
        </div>


        <div>
          <h2 style={{ letterSpacing: '1.3px', fontSize: '13px' }} className="font-bold text-[#2E2F35] mb-4">CONTACT</h2>
          <div className="flex flex-col gap-2 text-[#58595D] text-sm">
            <span><i className=" text-3lg fa-regular fa-envelope"></i> support@postpilot.com</span>
            <span className='mt-3'>
              Printed with ❤️ at our facility in South <br />
              Carolina.
            </span>
          </div>
        </div>

      </div>

      <hr className='mt-20 opacity-10' />

      <div className='flex flex-col md:flex-row mt-10 justify-between items-center gap-6 md:gap-0 text-center md:text-left'>

       
        <div>
          <img className='mx-auto md:mx-0' width={150} src={logo} alt="" />
          <p className='text-[#58595D] text-sm mt-2'>
            © 2022 PostPilot, Inc. All rights reserved.
          </p>
        </div>

        
        <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto items-center">

          <button className="
      w-full md:w-20 h-10 bg-white rounded-lg shadow-[3px_3px_0px_black]
      transition duration-200
      hover:translate-x-[3px] hover:translate-y-[3px]
      hover:shadow-none
      border-2
      cursor-pointer
    ">
            Login
          </button>

          <button className="
      w-full md:w-34 h-10 bg-[#FF6D2C] text-white rounded-lg shadow-[3px_3px_0px_black]
      transition duration-200
      hover:translate-x-[3px] hover:translate-y-[3px]
      hover:shadow-none
      border-black
      border-2
      cursor-pointer
    ">
            Try it for free
          </button>

        </div>

      </div>



    </div>




  )
}

export default Footer