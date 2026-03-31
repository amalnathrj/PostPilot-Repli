import React from 'react'
import image1 from '../assets/PostPilot Assets/review/image-removebg-preview (2).png'
import image2 from '../assets/PostPilot Assets/review/image-removebg-preview (3).png'
import image3 from '../assets/PostPilot Assets/review/image-removebg-preview (4).png'





const Reviews = () => {
  return (

    <div style={{ backgroundColor: '#FDF3EA'}}>
      <div className='text-center pt-20' >
        <h1 style={{ lineHeight: '1.1' }} className='   text-6xl lg:text-7xl font-bold text-[#2E2F35]'>PostPilot makes it a  <span className="text-[#009387]" style={{ fontFamily: "'Covered By Your Grace', cursive", fontWeight: '100' }}>cinch</span> to <br /> send personalized, profit- <br />generating postcards.</h1>



      </div>

      {/* SECTION 1 */}
      <div className="mt-20 px-5 sm:px-8 md:px-0 sm:mt-50">

        <h1
          style={{ lineHeight: '1.1' }}
          className='tracking-tight text-4xl sm:text-5xl md:text-6xl font-bold text-[#2E2F35] 
    mt-10 sm:mt-16 md:mt-60 
    ms-0 sm:ms-6 md:ms-17'
        >
          <span
            className="text-[#009387] ms-0 sm:ms-4 md:ms-0"
            style={{ fontFamily: "'Covered By Your Grace', cursive", fontWeight: '100' }}
          >
            Powerful
          </span> <br />
          acquisition <br />
          & retention
        </h1>

        <p
          style={{ letterSpacing: '0.2px' }}
          className='text-[#58595D] 
    mt-4 sm:mt-6 md:mt-7 
    ms-0 sm:ms-6 md:ms-17 
    text-base sm:text-lg md:text-xl'
        >
          Send one-off or triggered campaigns to customers <br />
          & prospects. Target email leads with MailMatch™.
        </p>

        <img
          className='mt-6 sm:mt-8 md:mt-3 ms-0 sm:ms-4 md:ms-9 w-full max-w-[600px]'
          src={image1}
          alt=""
        />
      </div>


      {/* SECTION 2 */}
      <div className="px-5 sm:px-8 md:px-0 lg:ms-75 xl:ms-180">

        <h1
          style={{ lineHeight: '1.1' }}
          className='tracking-tight text-4xl sm:text-5xl md:text-6xl font-bold text-[#2E2F35] 
    mt-16 sm:mt-20 md:mt-60 
    ms-0 sm:ms-6 md:ms-17'
        >
          <span
            className="text-[#009387]"
            style={{ fontFamily: "'Covered By Your Grace', cursive", fontWeight: '100' }}
          >
            Fight back
          </span>{" "}
          against iOS <br />
          updates, jacked-up <br />
          CPCs & spam folders
        </h1>

        <p
          style={{ letterSpacing: '0.2px' }}
          className='text-[#58595D] 
    mt-4 sm:mt-6 md:mt-7 
    ms-0 sm:ms-6 md:ms-17 
    text-base sm:text-lg md:text-xl'
        >
          Deliver your message to all of your customers — for less than the <br />
          cost of a click.
        </p>

        <img
          className='mt-6 sm:mt-8 md:mt-3 ms-0 sm:ms-4 md:ms-13 w-full max-w-[600px]'
          src={image2}
          alt=""
        />
      </div>


      {/* SECTION 3 */}
      <div className="px-5 sm:px-8 md:px-0">

        <h1
          style={{ lineHeight: '1.1' }}
          className='tracking-tight text-4xl sm:text-5xl md:text-6xl font-bold text-[#2E2F35] 
    mt-16 sm:mt-20 md:mt-60 
    ms-0 sm:ms-6 md:ms-17'
        >
          Done for{" "}
          <span
            className="text-[#009387]"
            style={{ fontFamily: "'Covered By Your Grace', cursive", fontWeight: '100' }}
          >
            you
          </span>
        </h1>

        <p
          style={{ letterSpacing: '0.2px' }}
          className='text-[#58595D] 
    mt-4 sm:mt-6 md:mt-7 
    ms-0 sm:ms-6 md:ms-17 
    text-base sm:text-lg md:text-xl'
        >
          From design & strategy to stamp-licking, our ecom <br />
          experts help you every step of the way.
        </p>

        <img
          className='mt-6 sm:mt-8 md:mt-3 ms-0 sm:ms-4 md:ms-12 w-full max-w-[550px]'
          src={image3}
          alt=""
        />

        <button className="
    w-full sm:w-auto md:w-60
    px-6
    h-12 md:h-14 bg-[#FF6D2C] text-white rounded-lg
    mt-6 sm:mt-8 md:mt-10
    ms-0 sm:ms-6 md:ms-17
    shadow-[3px_3px_0px_black]
    transition duration-200
    hover:translate-x-[3px] hover:translate-y-[3px]
    hover:shadow-none
    border-2 border-black
    cursor-pointer
    font-bold
    text-xs
    tracking-widest
  ">
          TRY IT RISK-FREE
        </button>

      </div>

      <h2 className='text-[#FDF3EA]'>empty</h2>
     <h2 className='text-[#FDF3EA]'>empty</h2>
     <h2 className='text-[#FDF3EA]'>empty</h2>






    </div>

  )
}

export default Reviews