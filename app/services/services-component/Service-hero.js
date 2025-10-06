
import {Julius_Sans_One} from "next/font/google";
import React from 'react'
import Image from 'next/image'

const julius_sans_one = Julius_Sans_One({  // Fixed: Correct variable name and function call
  weight: '400',
  subsets: ['latin'],
  
});
export default function ServiceHero() {
  return (
    <>
    <section className={` max-sm:mt-5  mt-10 md:mt-18 py-16  text-center l`}>
      <div className='fixed top-18 right-0 left-0 bottom-90 z-[-2] rounded-b-3xl'>
        <div className={` z-[1] absolute  flex flex-col justify-center items-center text-white right-0 left-0  h-55 `}>
            <h1 className='text-5xl md:leading-18 md:text-[100px] font-bold'>OUR SERVICES</h1>
            <p className='text-3xl  md:text-[40px] font-semibold md:self-end md:w-265'>Top class services</p>

        </div>
        <Image className='object-cover rounded-b-3xl' src={"/img/service-hero-blank.png"} alt='services' fill/>

     

      </div>

    <h1 className={`text-4xl md:text-5xl leading-10 font-medium kaisei-font `} > Helping Hands for Every Corner of Your Home</h1>
    <p className={`mt-4 text-lg leading-5 md:font-bold `}>EezMetro brings care, quality, and peace of mind into every service we deliver.</p>
    {/* <button className="mt-6 bg-blue-500 text-white py-2 px-6 rounded">Book a Service</button> */}
  </section>

    </>
  )
}
