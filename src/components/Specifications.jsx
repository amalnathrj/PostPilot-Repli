import React from 'react'
import image1 from '../assets/PostPilot Assets/cd6147a7a87032ec5cf52e9ca3ca12d451f091b1.png'
import image2 from '../assets/PostPilot Assets/65734326ce47df9b33362e37a81bc5f283280abf.png'
import image3 from '../assets/PostPilot Assets/ad98092c714fab3d9b21fb2d42642f5429cb0a73.png'
import image4 from '../assets/PostPilot Assets/9fdcb2105ff421f220e9e29dee8bdde8da7f4a1b.png'
import image5 from '../assets/PostPilot Assets/6c091a003564841fa5d9ca068d58b5c777c8d0fb.png'
import image6 from '../assets/PostPilot Assets/99637a70b408e0be832eda56a050a1d4f1539437.png'



const Specifications = () => {
  return (
    <>

      <div className="text-center text-4xl md:text-6xl font-bold text-[#2E2F35] mt-16 px-4">
        <h1 data-aos="fade-up" style={{ lineHeight: '1.2' }}>
          Everything your brand needs to <br />
          <span
            className="text-[#009387]"
            style={{ fontFamily: "'Covered By Your Grace', cursive", fontWeight: '100' }}
          >
            make your brand unforgettable
          </span>
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-3 mt-10 place-items-center">

        <div data-aos="fade-down-right" style={{ backgroundColor: '#FDF3EA' }} className=" md:w-180   md:h-120 lg:w-100 w-[90%] rounded-xl mt-5 flex flex-col items-center">
          <img className="mt-6" width={300} src={image1} alt="" />
          <h2 className="leading-tight text-[1.5rem] md:text-[1.8rem] mt-6 text-center font-semibold text-[#2E2F35]">
            Plug-and-play with <br /> your stack
          </h2>
          <p style={{ lineHeight: '1.9' }} className="text-center mt-3 text-sm md:text-base text-[#58595D] px-4">
            Native integrations provide seamless <br /> segmentation, automation & tracking. No <br /> clunky spreadsheets.
          </p>
        </div>




        <div data-aos="fade-down" style={{ backgroundColor: '#E0F8F2' }} className="md:w-180   md:h-120 lg:w-100  w-[90%] rounded-xl mt-5 flex flex-col items-center">
          <img className="mt-10" width={280} src={image2} alt="" />
          <h2 className="leading-tight text-[1.5rem] md:text-[1.8rem] mt-8 text-center font-semibold text-[#2E2F35]">
            Run campaigns <br /> on autopilot
          </h2>
          <p style={{ lineHeight: '1.9' }} className="text-center mt-3 text-sm md:text-base text-[#58595D] px-4">
            Ink profits while you sleep: Just set it and <br /> forget it.
          </p>
        </div>




        <div data-aos="fade-down-left" style={{ backgroundColor: '#EEECFF' }} className="md:w-180   md:h-120 lg:w-100 w-[90%] rounded-xl mt-5 flex flex-col items-center">
          <img className="mt-8" width={280} src={image3} alt="" />
          <h2 className="leading-tight text-[1.5rem] md:text-[1.8rem] mt-8 text-center font-semibold text-[#2E2F35]">
            Real-time ROI dashboard
          </h2>
          <p style={{ lineHeight: '1.9' }} className="text-center mt-3 text-sm md:text-base text-[#58595D] px-4">
            Track performance of every postcard by <br /> customer or discount code. Your CFO <br /> will love it.
          </p>
        </div>








        <div data-aos="fade-down-right" style={{ backgroundColor: '#D9F2F7' }} className="md:w-180   md:h-120 lg:w-100 w-[90%] rounded-xl mt-5 flex flex-col items-center">
          <img className="mt-6" width={280} src={image4} alt="" />
          <h2 className="leading-tight text-[1.5rem] md:text-[1.8rem] mt-8 text-center font-semibold text-[#2E2F35]">
            Deliver WOW with *real* handwritten cards
          </h2>
          <p style={{ lineHeight: '1.9' }} className="text-center mt-3 text-sm md:text-base text-[#58595D] px-4">
            Our proprietary robots use real pens and <br /> ink for an unforgettable VIP touch.
          </p>
        </div>





        <div data-aos="fade-down" style={{ backgroundColor: '#FAEDED' }} className="md:w-180   md:h-120 lg:w-100 w-[90%] rounded-xl mt-5 flex flex-col items-center">
          <img className="mt-8" width={240} src={image5} alt="" />
          <h2 className="leading-tight text-[1.5rem] md:text-[1.8rem] mt-8 text-center font-semibold text-[#2E2F35]">
            Predictable pricing
          </h2>
          <p style={{ lineHeight: '1.9' }} className="text-center mt-3 text-sm md:text-base text-[#58595D] px-4">
            Unlike CPCs, postage rates don’t change <br /> based on competition or who you’re <br /> targeting.
          </p>
        </div>





        <div data-aos="fade-down-left" style={{ backgroundColor: '#F1F1F1' }} className="md:w-180   md:h-120 lg:w-100 w-[90%] rounded-xl mt-5 flex flex-col items-center">
          <img className="mt-8" width={260} src={image6} alt="" />
          <h2 className="leading-tight text-[1.5rem] md:text-[1.8rem] mt-8 text-center font-semibold text-[#2E2F35]">
            Complimentary <br /> concierge service
          </h2>
          <p style={{ lineHeight: '1.9' }} className="text-center mt-3 text-sm md:text-base text-[#58595D] px-4">
            DTC is in our DNA. Our pros will build your <br /> strategy and custom designs using battle- <br />tested best practices.
          </p>
        </div>

      </div>

    </>



  )
}

export default Specifications