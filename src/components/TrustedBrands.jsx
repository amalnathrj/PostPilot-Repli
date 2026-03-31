import React from 'react'
import image3 from '../assets/PostPilot Assets/bb831f4c680b7d1826b1db274355f39643137d62.png'
import image4 from '../assets/PostPilot Assets/7df21917d34e3205d6a0b72b279664339854aec0.png'
import image5 from '../assets/PostPilot Assets/7922f59505620722773410c26793f44a37cf277c.png'
import image6 from '../assets/PostPilot Assets/f8fb0014b231557b42f8062cd4b996d302c75033.png'
import image7 from '../assets/PostPilot Assets/a6636b0ca48729bef82428c79d61d47fd84f0b89.png'
import image8 from '../assets/PostPilot Assets/0271ef4b3feb73692385916b14e6a79c2db70d3f.png'
import image9 from '../assets/PostPilot Assets/26c4f2656a222809a2559e842398c7cb0523f37c.png'
import image10 from '../assets/PostPilot Assets/062f229943acf5f52beb6326ef9b80d0f485a319.png'




const TrustedBrands = () => {
  return (
    <>
<div data-aos="fade-up" className="flex justify-center items-center text-center mt-25">
  <h1 style={{lineHeight: '1.2'}} className="text-6xl md:text-6xl font-bold text-[#2E2F35]">
    Trusted by thousands <br />of top DTC <span className="text-[#009387]"
          style={{ fontFamily: "'Covered By Your Grace', cursive", fontWeight: '100' }}>brands.</span>
  </h1>


</div>

<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 mt-20 place-items-center">
  
  <div data-aos="fade-right" className="flex flex-col items-center gap-7 mb-6">
    <img className="w-[250px] sm:w-[300px]" src={image3} alt="" /> 
    <img className="w-[150px] sm:w-[170px]" src={image7} alt="" />
  </div>

  <div data-aos="fade-right" className="flex flex-col items-center gap-7 mb-6">
    <img className="w-[250px] sm:w-[300px]" src={image4} alt="" />
    <img className="w-[180px] sm:w-[200px]" src={image8} alt="" />
  </div>

  <div data-aos="fade-left" className="flex flex-col items-center gap-7 mb-6">
    <img className="w-[250px] sm:w-[300px]" src={image5} alt="" />
    <img className="w-[150px] sm:w-[170px]" src={image9} alt="" />
  </div>

  <div data-aos="fade-left" className="flex flex-col items-center gap-7 mb-6">
    <img className="w-[250px] sm:w-[300px]" src={image6} alt="" />
    <img className="w-[60px] sm:w-[70px]" src={image10} alt="" />
  </div>

</div>


</>




  )
}

export default TrustedBrands