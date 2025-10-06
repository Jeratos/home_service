"use client";
import React from 'react'
import { motion } from "motion/react";
function Testimonials() {
  return (
    
    <>
    <motion.h1
          whileInView={{ x:[-50,0],opacity:[0,1] }}  transition={{ duration: 2 , ease:"backOut"}}
            className="text-3xl h-12 w-full md:w-120 pl-5 md:pl-15 md:text-left text-center 
                           font-bold text-white bg-[#6C9FF8] rounded-none md:rounded-r-[25px] 
                           mb-12 flex items-center ">
      What Our Customers Say
    </motion.h1>
     <section className="bg-gray-100  py-16 px-6 sm:px-12">
  <div className="max-w-6xl mx-auto text-center">

    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {/* <!-- Testimonial Card --> */}
      <motion.div  whileInView={{opacity:[0,1],scale:[0.7,1]}} transition={{ duration: 0.5 , ease:"backOut"}} className="bg-white shadow-lg rounded-xl p-6">
        <p className="text-gray-600 italic mb-4">
          "ezzmetro provided amazing cleaning services. The team was professional and exceeded expectations!"
        </p>
        <div className="flex items-center gap-4">
          {/* <img src="/testimonials/user1.jpg" alt="Customer" className="w-12 h-12 rounded-full object-cover" /> */}
          <div className="text-left">
            <p className="font-semibold text-gray-800">Ravi Sharma</p>
            <p className="text-sm text-gray-500">Nagpur, India</p>
          </div>
        </div>
      </motion.div>

      {/* <!-- Repeat for more testimonials --> */}
      <motion.div  whileInView={{opacity:[0,1],scale:[0.7,1]}} transition={{ duration: 0.5 , ease:"backOut"}} className="bg-white shadow-lg rounded-xl p-6">
        <p className="text-gray-600 italic mb-4">
          "Quick and professional painting service. Loved how my home turned out!"
        </p>
        <div className="flex items-center gap-4">
          {/* <img src="/testimonials/user2.jpg" alt="Customer" className="w-12 h-12 rounded-full object-cover" /> */}
          <div className="text-left">
            <p className="font-semibold text-gray-800">Anita Verma</p>
            <p className="text-sm text-gray-500">Nagpur, India</p>
          </div>
        </div>
      </motion.div>

      <motion.div whileInView={{opacity:[0,1],scale:[0.7,1]}} transition={{ duration: 0.5 , ease:"backOut"}} className="bg-white shadow-lg rounded-xl p-6">
        <p className="text-gray-600 italic mb-4">
          "Reliable and affordable service. Booking was easy, and results were excellent!"
        </p>
        <div className="flex items-center gap-4">
          {/* <img src="/testimonials/user3.jpg" alt="Customer" className="w-12 h-12 rounded-full object-cover" /> */}
          <div className="text-left">
            <p className="font-semibold text-gray-800">Saurabh Mehta</p>
            <p className="text-sm text-gray-500">Nagpur, India</p>
          </div>
        </div>
      </motion.div>
    </div>
  </div>
</section>

    </>
  )
}

export default Testimonials