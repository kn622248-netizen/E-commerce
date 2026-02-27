import React from 'react'
import { assets } from '../assets/assets'

const Hero = () => {
  return (
   <div className="flex flex-col sm:flex-row border border-gray-400">

  {/* Left Side */}
  <div className="w-full sm:w-1/2 flex flex-col justify-center py-10 sm:py-0 text-[#414141]">

    {/* BESTSELLERS */}
    <div className="flex items-center gap-2 ml-40 mt-[45px]">
      <p className="w-8 md:w-11 h-[2px] bg-[#414141]"></p>
      <p className="font-medium text-sm md:text-base">OUR BESTSELLERS</p>
    </div>

    {/* Heading */}
    <h1 className="prata-regular text-3xl sm:py-3 lg:text-5xl leading-relaxed ml-40">
      Latest Arrivals
    </h1>

    {/* SHOP NOW */}
    <div className="flex items-center gap-2 ml-40 mt-1">
      <p className="font-semibold text-sm md:text-base">SHOP NOW</p>
      <p className="w-8 md:w-11 h-[2px] bg-[#414141]"></p>
    </div>

  </div>

  {/* Right Side */}
  <img className="w-full sm:w-1/2" src={assets.hero_img} alt="" />

</div>


        
  )
}

export default Hero
