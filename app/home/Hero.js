import Image from 'next/image'
import React from 'react'
import { motion } from 'motion/react'
import HeroMotion from './HeroMotion'


export default function Hero() {
  return (
    <>
    <header className='mt-15 md:mt-20'>
        <div className='relative rounded-[8px]'>
         <HeroMotion/>
          <div className='z-1 w-full absolute bg-[#00000057] top-0 right-0 bottom-0 rounded-[8px]'></div>
                                                                                           
          <Image 
            className=' w-full h-[300px] md:h-[500px] lg:h-125 object-cover rounded-[8px] z-0' 
            src="/img/home1 2.jpg" 
            alt='title'
            width={1999}
            height={1099}
            quality={100}
            priority
          />
        </div>
    </header>
    </>
  )
}