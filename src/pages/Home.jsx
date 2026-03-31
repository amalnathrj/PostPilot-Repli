import React from 'react'
import NavBar from '../components/NavBar'
import TrustedBrands from '../components/TrustedBrands'
import Reviews from '../components/Reviews'
import Specifications from '../components/Specifications'
import TwitterReview from '../components/TwitterReview'
import Footer from '../components/Footer'
import { motion } from "framer-motion";
import '../pages/Home.css'
import image1 from '../assets/PostPilot Assets/f4bc65e03cdbcb2422496937a044eac4a9514d4f.png'
import image2 from '../assets/PostPilot Assets/c19ba1ce932738dd3be5f2710016869eac1b3c3f.png'
import image3 from '../assets/PostPilot Assets/04ffb00b824fc4b834177a843f5993ed2c0627af.png'
import image4 from '../assets/PostPilot Assets/review/image-removebg-preview (5).png'
import image5 from '../assets/PostPilot Assets/2d36fcb1c7712ca26f1a62c09d363a782f6e5d72.png'
import image6 from '../assets/PostPilot Assets/c58f194e7724cc3689f3cfff9f4cd52796c0f8d9 (1).png'
import image7 from '../assets/PostPilot Assets/fb4fc34637b59126349135249ae03040c1b8d35d.png'
import image8 from '../assets/PostPilot Assets/85f3b1d6767494ee370f33da101059e7adda8e7a.png'
import image9 from '../assets/PostPilot Assets/6cb2a7d3b0d78ad4f2799c98974b500d45c4223b.png'
import image10 from '../assets/PostPilot Assets/16b46b8013d7429ebb01ff28ce1a1402e52088d4.png'
import image11 from '../assets/PostPilot Assets/fe4b2ed6fe6ac72131e60d65a784ad8a4665a864.png'
import image12 from '../assets/PostPilot Assets/5c48fe3e990317c7a3c976e93878538297dd9f70.jpg'
import image13 from '../assets/PostPilot Assets/e8981f178a6262023d18687c78cd489be5d102ec.jpg'


















const Home = () => {
  return (
    <div className="overflow-x-hidden">

      <NavBar />



      <div className="intro-page  lg:flex flex-col md:flex-row order-2 md:order-1">

        <div className='md:p-10 sm:p-10 lg:p-0 p-3'>



          <h1 
            className="ml-6 md:ml-15   lg:mt-[150px]"
            style={{
              fontWeight: '700',
              fontSize: '40px',
              color: '#2E2F35',
              letterSpacing: '0.7px',
              lineHeight: '1.1'
            }}
          >
            <span className="md:text-[75px]">
              Meet your <br />

              <motion.span
                className="inline-block bg-gradient-to-r from-[#009387] via-[#00c2a8] to-[#009387] bg-[length:200%_100%] bg-clip-text text-transparent"
                style={{
                  fontFamily: "'Covered By Your Grace', cursive",
                  fontWeight: '100'
                }}
                initial={{ x: -40, opacity: 0 }}
                animate={{
                  x: 0,
                  opacity: 1,
                  backgroundPosition: ["0% 50%", "100% 50%"]
                }}
                transition={{
                  x: { duration: 0.6, ease: "easeOut" },
                  opacity: { duration: 0.6 },
                  backgroundPosition: {
                    duration: 2,
                    repeat: Infinity,
                    ease: "linear"
                  }
                }}
              >
                favorite
              </motion.span>{" "}
              new (old) <br />

              marketing channel.
            </span>
          </h1>

          <p
            className="ml-6 md:ml-16"
            style={{
              fontSize: '16px',
              fontWeight: '400',
              marginTop: '20px',
              lineHeight: '28px',
              color: '#58595D'
            }}
          >
            <span className="md:text-[20px] md:leading-[36px] md:mt-[40px]">
              Remarkable results. Easier than email. Postcard marketing <br />
              reinvented for modern ecommerce.
            </span>
          </p>

          <div className="flex flex-col md:flex-row ml-6 md:ml-16 mt-6 md:mt-10">

            <button className="
   sm:w-auto  lg:w-60 
  px-6 h-12 lg:h-14 bg-[#FF6D2C] text-white rounded-lg
  shadow-[3px_3px_0px_black]
  transition duration-200
  hover:translate-x-[3px] hover:translate-y-[3px]
  hover:shadow-none
  border-2 border-black
  cursor-pointer
  tracking-widest  
  font-bold
  text-xs
">
              TRY IT RISK-FREE
            </button>




            <p className="mt-4 md:mt-2 md:ms-9">
              <i className="text-[#FDC639] fa-solid fa-star"></i>
              <i className="text-[#FDC639] ms-2 fa-solid fa-star"></i>
              <i className="text-[#FDC639] ms-2 fa-solid fa-star"></i>
              <i className="text-[#FDC639] ms-2 fa-solid fa-star"></i>
              <i className="ms-2 fa-solid fa-star"></i> <br />

              <span className="text-[#58595D] text-sm md:text-base">
                4.0 Shopify Rating
              </span>
            </p>

          </div>

        </div>

        <div className="relative w-full xl:mt-5 md:w-[710px] lg:mt-10 lg:mt-50   ms-0 md:ms-18 xl:ms-7 mt-10 md:mt-5 order-1 md:order-2 sm:ms-10">

          <img
            data-aos="fade-down-left"
            src={image1}
            alt="bg"
            className="w-full xl:w-200 lg:w-100"
          />

          <img
            src={image2}
            alt="overlay"
            className="absolute xl:h-180 xl:w-200 lg:w-100 lg:top-0 lg:h-100 top-0 left-0 w-full h-full object-cover"
          />

        </div>

      </div>

      <TrustedBrands />
      <div style={{ backgroundColor: '#F3FAFA' }}>
        <div className='h-160 mt-18 flex justify-center items-center text-center'>
          <h1 style={{ lineHeight: '1.2', marginTop: '-360px' }} className="text-6xl md:text-6xl font-bold text-[#2E2F35]">Why use direct mail? <br />
            It <span className="text-[#009387]" style={{ fontFamily: "'Covered By Your Grace', cursive", fontWeight: '100' }}>works</span> like crazy.</h1>
        </div>

        <div style={{ marginTop: '-340px' }} className="flex flex-col md:flex-row items-center justify-center gap-18 md:gap-20 lg:gap-47 text-center px-4 ">


          <div data-aos="zoom-in" className="flex flex-col items-center gap-4 max-w-xs md:mt-0 mt-10">
            <h1 className="text-5xl md:text-6xl font-bold text-[#2E2F35]">28X</h1>
            <p className="text-xs md:text-sm text-[#58595D]">
              Higher response rate than email <br /> & digital
            </p>

          </div>


          <div data-aos="zoom-in" className="flex flex-col items-center gap-4 max-w-xs">
            <img className="w-[180px] md:w-[220px]" src={image3} alt="" />
            <p className="text-xs md:text-sm  text-[#58595D]">
              Your messages get read
            </p>
          </div>


          <div data-aos="zoom-in" className="flex flex-col items-center gap-4 max-w-xs">
            <h1 className="text-5xl md:text-6xl font-bold text-[#2E2F35]">17 Days</h1>
            <p className="text-xs md:text-sm  text-[#58595D]">
              Lifespan of a postcard vs. <br /> seconds for email or SMS
            </p>
          </div>

        </div>

        <h1 className='text-[#F3FAFA]'>Emty</h1>
        <h1 className='text-[#F3FAFA]'>Emty</h1>
        <h1 className='text-[#F3FAFA]'>Emty</h1>


      </div>





      <Reviews />
      <Specifications />


      <div style={{ backgroundColor: '#E3F8F8' }} className='mt-20 '>
        <h1
          style={{ lineHeight: '1.2' }}
          className="text-3xl md:text-6xl text-center p-10 md:p-20 font-bold text-[#2E2F35]"
        >
          Fast launch. Fast results. <br />
          <span
            className="text-[#009387]"
            style={{ fontFamily: "'Covered By Your Grace', cursive", fontWeight: '100' }}
          >
            Here's how.
          </span>
        </h1>

        <div className="px-4 md:ms-30 space-y-6 md:space-y-8">



          <h1 className="text-2xl md:text-4xl font-bold text-[#2E2F35] opacity-40 leading-snug">
            <span
              className="text-4xl md:text-6xl text-[#009387] opacity-90"
              style={{ fontFamily: "'Covered By Your Grace', cursive", fontWeight: '100' }}
            >
              01
            </span>
            <span className="text-[#E3F8F8]">.........</span>Segment
          </h1>

          <h1 className="text-2xl md:text-4xl font-bold text-[#2E2F35] opacity-40 leading-snug">
            <span
              className="text-4xl md:text-6xl text-[#009387] opacity-90"
              style={{ fontFamily: "'Covered By Your Grace', cursive", fontWeight: '100' }}
            >
              02
            </span>
            <span className="text-[#E3F8F8]">.......</span>Design
          </h1>

          <h1 className="text-2xl md:text-4xl font-bold text-[#2E2F35] leading-snug">
            <span
              className="text-4xl md:text-6xl text-[#009387]"
              style={{ fontFamily: "'Covered By Your Grace', cursive", fontWeight: '100' }}
            >
              03
            </span>
            <span className="text-[#E3F8F8]">........</span>Send
          </h1>

          <img style={{ marginTop: '-20px' }} className='absolute' width={60} src={image4} alt="" />

          <p
            style={{ lineHeight: '1.6', letterSpacing: '.5px', marginTop: '-30px' }}
            className="text-base md:text-xl text-[#58595D] md:ms-29 ms-20 "
          >
            One-off announcements or automatically <br />
            triggered flows. Customers receive their <br />
            personalized cards within a week.
          </p>

          <h1 className="text-2xl md:text-4xl font-bold text-[#2E2F35] opacity-40 leading-snug">
            <span
              className="text-4xl md:text-6xl text-[#009387] opacity-90"
              style={{ fontFamily: "'Covered By Your Grace', cursive", fontWeight: '100' }}
            >
              04
            </span>
            <span className="text-[#E3F8F8]">........</span>Convert
          </h1>

        </div>
        <h1 className='text-[#E3F8F8]'>Empty</h1>
        <h1 className='text-[#E3F8F8]'>Empty</h1>
        <h1 className='text-[#E3F8F8]'>Empty</h1>
        <h1 className='text-[#E3F8F8]'>Empty</h1>




      </div>




      <TwitterReview />

      <div style={{ backgroundColor: '#EEECFF', minHeight: '900px', marginTop: '100px' }}>

        <div className='lg:flex md:p-1 flex-col md:flex-row items-center'>

          <div className='mt-10 md:mt-30 ms-0 md:ms-20 flex justify-center'>
            <img className='w-[90%] md:w-[600px]' src={image5} alt="" />
          </div>


          <div className='px-5 md:px-0'>

            <h1
              style={{ lineHeight: '1.1', letterSpacing: '0.6px' }}
              className='text-3xl md:text-6xl md:ms-25 mt-10 md:mt-20 font-bold text-[#2E2F35]'
            >
              How <span
                className="text-[#009387]"
                style={{ fontFamily: "'Covered By Your Grace', cursive", fontWeight: '100' }}
              >Obvi</span> Drives <br className='hidden md:block' />
              Profits with Hands- <br className='hidden md:block' />
              Off Postcard <br className='hidden md:block' />
              Campaigns
            </h1>

            <p
              style={{ letterSpacing: '0.4px' }}
              className='mt-6 md:ms-25 md:mt-10 text-base md:text-xl text-[#58595D]'
            >
              The 🚀 supplements brand wanted to offset high ad costs <br className='hidden md:block' />
              and reach dormant customers. They scored 1000%+ ROIs.
            </p>


            <div className='flex flex-wrap justify-center md:justify-start gap-8 md:gap-25 mt-8 md:mt-10 md:ms-25'>
              <div>
                <h2 className='text-2xl md:text-4xl font-bold text-[#2E2F35]'>1468%</h2>
                <p className='text-[#58595D] text-sm md:text-base'>ROI</p>
              </div>

              <div>
                <h2 className='text-2xl md:text-4xl font-bold text-[#2E2F35]'>8.59%</h2>
                <p className='text-[#58595D] text-sm md:text-base'>Conversion Rate</p>
              </div>

              <div>
                <h2 className='text-2xl md:text-4xl font-bold text-[#2E2F35]'>$73,457</h2>
                <p className='text-[#58595D] text-sm md:text-base'>Sales Generated</p>
              </div>
            </div>


            <button className="
        w-40 md:w-60 h-12 md:h-14 bg-[#FFFFFF] text-black rounded-lg
        mt-10 md:mt-10
        md:ms-25
        ms-20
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
              READ CASE STUDY
            </button>


            <div className='flex flex-wrap justify-center md:justify-start mt-20 md:mt-15 gap-6 md:gap-10 md:ms-25'>
              <img width={70} src={image6} alt="" />
              <img className='opacity-20' width={170} src={image7} alt="" />
              <img className='opacity-30' width={70} src={image8} alt="" />
              <img className='opacity-20' width={180} src={image9} alt="" />
            </div>


            <div className='flex mt-8  md:ms-20 px-5 md:px-0'>
              <hr className='border w-20 md:w-30 mt-1 border-[#009387]' />
              <hr className='border flex-1 mt-1 opacity-10' />
            </div>

          </div>
        </div>
      </div>



      <div style={{ backgroundColor: '#FF6D2C', minHeight: '620px' }}>

        <div className="lg:flex flex-col md:flex-row items-center">


          <div className="order-2 md:order-1 text-center md:text-left px-5 md:px-0">

            <h1
              className="text-4xl md:p-10 md:text-7xl lg:ml-15 lg:mt-10 md:text-center lg:mt-[10px]"
              style={{
                fontWeight: '700',
                color: '#FFFFFF',
                letterSpacing: '0.7px',
                lineHeight: '1.2'
              }}
            >
              Try PostPilot <br /> Risk-Free
            </h1>

            <p
              className="mt-4 md:text-center  lg:ml-16"
              style={{
                fontSize: '16px',
                md: { fontSize: '19px' },
                lineHeight: '28px',
                color: '#FFFFFF'
              }}
            >
              No contracts. No commitments. Guaranteed results.*
            </p>

            <div className="flex  flex-col md:ms-75  lg:flex-row items-center md:items-start justify-center md:justify-start mt-6 lg:mt-10 lg:ml-16">

              <button className="
          w-full md:w-50 h-12 md:h-14 bg-[#FFFFFF] text-black rounded-lg
          shadow-[3px_3px_0px_black]
          transition duration-200
          hover:translate-x-[3px] hover:translate-y-[3px]
          hover:shadow-none
          border-2 border-black
          cursor-pointer
          tracking-widest  
          font-bold
          text-xs
        ">
                GET STARTED
              </button>

              <p className="mt-4 lg:mt-2 md:ms-9 text-center md:text-left">
                <i className="text-white fa-solid fa-star"></i>
                <i className="text-white ms-2 fa-solid fa-star"></i>
                <i className="text-white ms-2 fa-solid fa-star"></i>
                <i className="text-white ms-2 fa-solid fa-star"></i>
                <i className="ms-2 fa-solid fa-star"></i> <br />

                <span className="text-white  text-sm lg:text-base">
                  4.0 Shopify Rating
                </span>
              </p>

            </div>

            <p
              className="mt-8 lg:mt-10 md:text-center lg:ml-16 opacity-70 text-xs lg:text-sm"
              style={{
                lineHeight: '24px',
                color: '#FFFFFF'
              }}
            >
              * for qualified brands with over $1m annual Shopify revenue.
            </p>

          </div>


          <div className="relative w-[90%] lg:w-[660px] md:ms-6 mt-8 lg:mt-7 lg:ms-40 order-1 lg:order-2">
            <img
              src={image10}
              alt="bg"
              className="w-full"
            />
          </div>

        </div>
      </div>

      <div style={{ backgroundColor: '#F3FAFA' }}>
        <div >
          <h1 className='text-6xl text-center font-bold text-[#2E2F35]  p-20'>Latest trends & <span className="text-[#009387]"
            style={{ fontFamily: "'Covered By Your Grace', cursive", fontWeight: '100' }}>insights</span></h1>
        </div>

        <div className="flex justify-center items-center px-5">

          <div className="flex flex-col md:flex-row flex-wrap justify-center items-center gap-8 md:gap-12 mt-10">


            <div className="text-center">
              <img
                className="w-[300px] h-[200px] md:w-[350px] md:h-[220px] object-cover rounded-xl"
                src={image11}
                alt=""
              />
              <h3 className="mt-4 text-lg md:text-xl font-bold text-[#2E2F35] leading-snug">
                3 Low-Cost Campaigns <br /> You Must Run to Win BFCM
              </h3>
            </div>


            <div className="text-center">
              <img
                className="w-[300px] h-[200px] md:w-[350px] md:h-[220px] object-cover rounded-xl"
                src={image12}
                alt=""
              />
              <h3 className="mt-4 text-lg md:text-xl font-bold text-[#2E2F35] leading-snug">
                Postcard Marketing: The <br /> Definitive Guide to High <br /> ROI [2022]
              </h3>
            </div>


            <div className="text-center">
              <img
                className="w-[300px] h-[200px] md:w-[350px] md:h-[220px] object-cover rounded-xl"
                src={image13}
                alt=""
              />
              <h3 className="mt-4 text-lg md:text-xl font-bold text-[#2E2F35] leading-snug">
                The Ultimate Guide to Thank <br /> You Notes for Ecommerce
              </h3>
            </div>

          </div>

        </div>
        <h1 style={{ color: '#F3FAFA' }}>empty</h1>
        <h1 style={{ color: '#F3FAFA' }}>empty</h1>
        <h1 style={{ color: '#F3FAFA' }}>empty</h1>

      </div>






      <Footer />
    </div>
  )
}

export default Home