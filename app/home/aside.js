"use client"

import Link from 'next/link'
import React from 'react'
import Image from 'next/image'
import { motion } from "motion/react";    

export default function Aside() {
  return (
    <>

      <motion.div animate={{x:[-50,0], opacity:[0,1]}} transition={{duration: 1,ease:"backOut"}} className='max-w-full mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='bg-gradient-to-br from-[#f5f1f8] via-[#e8ddf3] to-[#f7f3f3]  rounded-lg shadow-xl overflow-hidden my-12'>
          <div className='flex flex-col md:flex-row'>
            {/* Content Section */}
            <motion.div whileInView={{x:[-100,0], opacity:[0,1]}} transition={{duration: 0.5,ease:'backOut',delay:0.5}} className='w-full md:w-1/2 p-6 md:p-12 space-y-6'>
              <div className='space-y-2'>
                <h1 className='text-3xl md:text-4xl lg:text-[37px] font-bold text-[#6C9FF8] transition-transform duration-300 hover:scale-105'>
                  Our Mission
                </h1>
                <div className='w-40 md:w-60 h-1 rounded-r-lg bg-[#6C9FF8] transition-all duration-300 hover:w-full'></div>
              </div>
              
              <p className='text-lg md:text-2xl lg:text-[25px] leading-relaxed italic text-gray-700'>
                At ezzmetro, we specialize in transforming your living space with our expert services in painting, plumbing, electrical work, and more. Let us help you create the home of your dreams with our reliable and professional team.
              </p>
              
              <div className='pt-4'>
                <Link 
                  href="./about" 
                  className='inline-block bg-[#5C5C5C] text-white px-6 py-3 rounded-lg
                            text-lg font-medium transition-all duration-300
                            hover:bg-[#6C9FF8] hover:shadow-lg hover:-translate-y-1
                            focus:outline-none focus:ring-2 focus:ring-[#6C9FF8] focus:ring-offset-2'
                > 
                  Know more about us
                </Link>
              </div>
            </motion.div>

            {/* Image Section */}
            <motion.div whileInView={{y:[-50,0], opacity:[0,1]}} transition={{duration: 0.5,ease:"backInOut",delay:0.5}} className='w-full md:w-1/2 relative h-[300px] md:h-auto'>
              <div className='relative h-full'>
                <Image 
                  className='object-cover w-full h-full rounded-b-lg md:rounded-none md:rounded-r-lg
                           transition-transform duration-500 hover:scale-105' 
                  src="/img/paint-wall.jpg" 
                  alt='Professional home service demonstration'
                  width={800}
                  height={600}
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </>
  )
}