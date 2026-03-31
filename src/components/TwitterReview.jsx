import React from 'react'
import image1 from '../assets/PostPilot Assets/9c3243123ce3577ca2c46d468a3d4c48fe791f32.jpg'
import image2 from '../assets/PostPilot Assets/c016ff7f6cd4c2abce8acbc5e521ed3cb5f81192.jpg'
import image3 from '../assets/PostPilot Assets/40980450aa1a22cca339062a9b9feffbb038c37d.jpg'




const TwitterReview = () => {
  return (
    <>
      <div>
        <h1 className="font-bold text-4xl md:text-6xl text-[#2E2F35] text-center mt-20">
          PostPilot is 🔥 for{" "}
          <span
            className="text-[#009387]"
            style={{ fontFamily: "'Covered By Your Grace', cursive", fontWeight: '100' }}
          >
            DTC
          </span>
        </h1>
      </div>

      <div className="flex justify-center mt-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 2xl:grid-cols-4 mt-6  place-items-center">

          <div className="bg-white rounded-xl border-2 border-gray-400 p-6 w-[90%] xl:w-80 lg:w-[400px] flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  className="w-[70px] h-[70px] rounded-full object-cover"
                  src="https://thumb.photo-ac.com/96/9682b9d1b78e9bd04ac5d9cab2da60e1_t.jpeg"
                />
                <h1 className="text-sm font-semibold">
                  Rahul Verma <br />
                  <span className="text-[#58595D]">@rahul_verma</span>
                </h1>
              </div>
              <i className="fa-brands fa-twitter text-[#1DA1F2]"></i>
            </div>

            <p className="text-sm text-[#58595D] leading-relaxed">
              <span className='font-bold'>PostPilot</span> has been a game changer for our retention strategy.
              Super simple to use and the ROI is clearly visible. Highly recommended. Their team is also top notch
              and super helpful every time we set something up. We’ve seen a noticeable increase in repeat customers
              since we started using it, and the setup process was surprisingly smooth.
            </p>
          </div>

          <div className="bg-white rounded-xl border-2 border-gray-400 p-6 w-[90%] xl:w-80 lg:w-[300px] flex flex-col gap-4 mt-5 md:mt-7 md:mt-0 lg:ms-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img className="w-[70px] h-[70px] rounded-full object-cover" src={image2} />
                <h1 className="text-sm font-semibold">
                  Nathan Woods <br />
                  <span className="text-[#58595D]">@HeisNathan</span>
                </h1>
              </div>
              <i className="fa-brands fa-twitter text-[#1DA1F2]"></i>
            </div>

            <p className="text-sm text-[#58595D] leading-relaxed">
              We have done some really effective winback campaigns reaching customers 360–720 days after purchase
              and the results have been amazing. <span className='font-bold'>PostPilot</span> team is one of my favorites
              to work with. They are responsive, knowledgeable, and always ready to help optimize campaigns.
            </p>
          </div>

          <div className="bg-white rounded-xl border-2 border-gray-400 p-6 w-[90%] xl:w-80 lg:w-[300px] flex flex-col md:mt-7 gap-4 mt-5 md:mt-0 ">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img className="w-[70px] h-[70px] rounded-full object-cover" src={image3} />
                <h1 className="text-sm font-semibold">
                  Chris Lander <br />
                  <span className="text-[#58595D]">@chris_basis</span>
                </h1>
              </div>
              <i className="fa-brands fa-twitter text-[#1DA1F2]"></i>
            </div>

            <p className="text-sm text-[#58595D] leading-relaxed">
              Another +1 for <span className='font-bold'>PostPilot</span>. Have only done winbacks so far, but it's been
              wonderful. Their team is also top notch and super helpful every time we set something up. Highly recommend
              it for any DTC brand looking to boost retention and engagement through direct mail.
            </p>
          </div>

          <div className="bg-white rounded-xl border-2 border-gray-400 p-6 w-[90%] xl:w-80 lg:w-[300px] flex flex-col gap-4 md:mt-7 mt-5 md:mt-0 ">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img className="w-[70px] h-[70px] rounded-full object-cover" src={image1} />
                <h1 className="text-sm font-semibold">
                  Helen Guo <br />
                  <span className="text-[#58595D]">@HelenGuo_</span>
                </h1>
              </div>
              <i className="fa-brands fa-twitter text-[#1DA1F2]"></i>
            </div>

            <p className="text-sm text-[#58595D] leading-relaxed">
              Been using <span className="font-bold">PostPilot</span> for years. It's been great for re-engagement and
              bringing back inactive customers. You can get really creative with your messaging and campaigns, and the
              platform makes it easy to execute everything smoothly.
            </p>

          </div>



        </div>




      </div>
      <button className="
         md:w-60 h-12 md:h-14 bg-[#FF6D2C] text-white rounded-lg
        w-40 
        ms-25
        mt-8
        shadow-[3px_3px_0px_black]
        transition duration-200
        hover:translate-x-[3px] hover:translate-y-[3px]
        hover:shadow-none
        border-2 border-black
        cursor-pointer
        md:ms-17 md:mt-10
        font-bold
        text-xs
        tracking-widest 
        lg:ms-150
        lg:mt-30
        md:ms-65
        
      ">
        TRY IT RISK-FREE
      </button>
    </>
  )
}

export default TwitterReview
