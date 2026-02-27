import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import Newsletterbox from '../components/Newsletterbox'   // ✅ FIXED IMPORT

const About = () => {
  return (
    <div>
      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1={'ABOUT'} text2={'US'} />
      </div>

      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img
          className='w-full md:max-w-[450px]'
          src={assets.about_img}
          alt=''
        />

        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
          <p>
            Welcome to Forever, your one-stop shop for trendy fashion, everyday essentials,
            and lifestyle products. We bring you high-quality items at the best prices,
            with fast delivery and a smooth shopping experience.
          </p>

          <p>
            Welcome to Forever, a place where style meets comfort. We started Forever with a
            simple idea — to make quality products accessible to everyone. Our goal is to bring
            you the latest trends, reliable essentials, and a smooth shopping experience that
            you can trust.
            <br /><br />
            At Forever, every product is selected with care. We focus on quality, affordability,
            and designs that fit your everyday life. Whether you're dressing up, upgrading your
            lifestyle, or searching for the perfect gift, we want you to find it here — easily
            and confidently.
            <br /><br />
            We believe shopping should feel simple, enjoyable, and reliable. That’s why we are
            always working to improve, grow, and serve you better.
            <br /><br />
            Thank you for choosing Forever.
          </p>

          <b className='text-gray-800'>Our Mission</b>
          <p>
            Discover a new way of shopping with Forever, your trusted online store for everyday
            essentials, fashion, and lifestyle products. We bring you quality items, affordable
            prices, and a smooth shopping experience designed for comfort and convenience.
          </p>
        </div>
      </div>

      <div className='text-xl py-4'>
        <Title text1={'WHY'} text2={'CHOOSE US'} />
      </div>

      <div className='flex flex-col md:flex-row text-sm mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Quality Assurance:</b>
          <p className='text-gray-600'>
            We bring you quality items, affordable prices, and a smooth shopping experience
            designed for comfort and convenience.
          </p>
        </div>

        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Convenience:</b>
          <p className='text-gray-600'>
            Our mission is simple — offer great products at fair prices, with a seamless
            experience from browsing to delivery. Whether you're shopping for yourself or
            gifting someone special, Forever has something for everyone.
          </p>
        </div>

        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Exceptional Customer Service:</b>
          <p className='text-gray-600'>
            At Forever, we bring together style, quality, and comfort in one place. Our
            collection is carefully chosen to give you the best products at prices you'll love.
          </p>
        </div>
      </div>

      <Newsletterbox />
    </div>
  )
}

export default About
