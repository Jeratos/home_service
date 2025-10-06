"use client";
import React from 'react'
import { motion } from 'motion/react'
export default function HeroMotion() {
  return (
    <> <div className='z-2 flex flex-col items-start absolute top-0 right-0 bottom-0 left-0 text-white p-4 md:p-0'>
            <motion.h1  animate={{x:[-50,0],opacity:[0,1]}} transition={{ease:'easeIn',duration:0.5 }} className='text-4xl md:text-6xl lg:text-8xl font-semibold text-center md:text-left md:ml-10 w-full md:w-170 leading-tight md:leading-20 lg:leading-28 bg-gradient-to-tl from-[#F4EDF9] to-[#FFFFFF] bg-clip-text text-transparent italic'>
              Your Home, Our Priority...
            </motion.h1>
            <motion.p  animate={{x:[-50,0],opacity:[0,1]}} transition={{ duration: 1,ease:'easeIn' }} className='kaisei-font  text-2xl md:text-4xl text-[#E2F0EF] lg:text-5xl font-thin w-full md:w-170 text-left md:ml-10 leading-normal md:leading-15 mt-4 italic'>
              Experience Quality Home Services Tailored to Your Needs and Lifestyle
            </motion.p>
</div>
<motion.div 
whileInView={{ scale: [0.7, 1], opacity: [0, 1] }}
  animate={{ scale: [0.7, 1], opacity: [0, 1] }}
  transition={{ duration: 1, ease: "backOut" }}
  className='absolute flex flex-col justify-center items-center z-3 bg-gradient-to-br bottom-[-56] md:bottom-[-100] right-5 md:right-20 from-[#ffffffdf] via-[#bcbcbce2] to-[#ffffff] rounded-[50%] h-40 w-40 md:h-67 md:w-69'>
    <h1 className='text-center text-[32px] md:text-[44px] font-semibold'>90%</h1>
    <span className='text-center text-[16px] md:text-[19px] font-medium'>Customer Satisfaction</span>
    <span className='text-center text-[14px] md:text-[16px] px-3 md:px-5 font-serif'>Quick turnaround times for all your home projects.</span>
</motion.div></>
  )
}
