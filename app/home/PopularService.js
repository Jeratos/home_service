"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { motion } from "motion/react";

export default function PopularService() {
  return (
    <>
      <motion.h1
      whileInView={{ x:[-50,0],opacity:[0,1] }}  transition={{ duration: 2 , ease:"backOut"}}
        className="text-3xl h-12 w-full md:w-100 pl-8 md:text-left text-center 
                       font-semibold text-white bg-[#6C9FF8] rounded-none md:rounded-r-[25px] 
                       mb-12 flex items-center "
      >
        Our Popular Services
      </motion.h1>
      <main
        className="bg-gradient-to-br from-[#f5f1f8] via-[#e8ddf3] to-[#f7f3f3] 
                       px-6 md:px-10 mb-10 py-8 rounded-xl shadow-lg"
      >
        {/* service 1 */}
        <div
          className="flex flex-col md:flex-row items-center justify-between mb-12
                       "
        >
          <div
            className="self-start text-center md:text-left mt-5 mb-8 md:mb-0 
                         backdrop-blur-sm  p-6 rounded-lg "
          >
            <motion.h2 whileInView={{ x:[-50,0],opacity:[0,1] }} transition={{ duration: 0.5 , ease:"backOut"}} className="text-[35px] mb-5 pl-5 font-semibold group">
              house painting:
              <p
                className=" w-full h-[2px] bg-[#6C9FF8]"
   
              ></p>
            </motion.h2>
            <motion.p whileInView={{ x:[-50,0],opacity:[0,1] }} transition={{ duration: 0.8 , ease:"backOut"}} className="text-[20px] p-5 text-gray-700 leading-relaxed">
              Transform your space with our professional painting services.
              Experience top-notch service from skilled professionals dedicated
              to your satisfaction.
            </motion.p>

     {/* button section  */}
            <motion.p whileInView={{ x:[-50,0],opacity:[0,1] }} transition={{ duration: 0.2 , ease:"backOut"}} className="flex flex-col md:flex-row gap-5 md:gap-1 mt-10 text-center md:text-left px-5 space-x-4">
              <motion.span whileHover={{backgroundColor:"#6C9FF8"}} className="text-white w-full md:w-30 px-6 py-3 rounded-xl bg-[#0ac5b2] transform transition-all duration-300 translate-y-0 hover:translate-y-[-5px] hover:shadow-lg">
                <Link
                
                   href={`/booking/House Painting`}
                >
                Book now
              </Link>
              </motion.span>
              <motion.span whileHover={{backgroundColor:"#6C9FF8"}} className="text-white w-full md:w-31 px-6 py-3 rounded-xl bg-[#5C5C5C] transform transition-all duration-300 translate-y-0 hover:translate-y-[-5px] hover:shadow-lg">
                <Link
                 href={`/services/68585f0e2304ec980b035042`}
                >
                read more
              </Link>
              </motion.span>
              
            </motion.p>
          </div>
          <motion.div whileInView={{ x:[100,0],opacity:[0,1] }} transition={{ duration: 1 , ease:"backOut"}} className="group overflow-hidden rounded-xl shadow-lg">
            <Image
              src="/img/painting.jpg"
              alt="Painting Service"
              width={1200}
              height={200}
              className="rounded-xl transform transition-transform duration-500 
                         group-hover:scale-110"
              priority
            />
          </motion.div>
        </div>

        {/* service 2 */}
        <div
          className="flex flex-col md:flex-row-reverse items-center justify-between mb-12
                       "
        >
          <div
            className="self-start text-center md:text-left mt-5 mb-8 md:mb-0
                         backdrop-blur-sm  p-6 rounded-lg "
          >
            <motion.h2 whileInView={{ x:[50,0],opacity:[0,1] }} transition={{ duration: 0.5 , ease:"backOut"}} className="text-[35px] mb-5 pl-5 font-semibold group">
              house cleaning:
              <p
                className="w-full h-[2px] bg-[#6C9FF8] 
                         "
              ></p>
            </motion.h2>
            <motion.p whileInView={{ x:[50,0],opacity:[0,1] }} transition={{ duration: 0.8 , ease:"backOut"}} className="text-[20px] p-5 text-gray-700 leading-relaxed">
              Reliable house cleaning services to keep your home spotless.
              Experience top-notch services from skilled professionals dedicated
              to your satisfaction.
            </motion.p>

            {/* button section  */}

            <motion.p whileInView={{ x:[50,0],opacity:[0,1], }} transition={{ duration: 0.1 }} className="flex flex-col md:flex-row gap-5 md:gap-1 mt-10 text-center md:text-left px-5 space-x-4">
               <motion.span whileHover={{backgroundColor:"#6C9FF8"}} className="text-white w-full md:w-30 px-6 py-3 rounded-xl bg-[#0ac5b2] transform transition-all duration-300 translate-y-0 hover:translate-y-[-5px] hover:shadow-lg">
                <Link
                  href={`/booking/House Cleaning`}
                >
                Book now
              </Link>
              </motion.span>
              <motion.span whileHover={{backgroundColor:"#6C9FF8"}} className="text-white w-full md:w-31 px-6 py-3 rounded-xl bg-[#5C5C5C] transform transition-all duration-300 translate-y-0 hover:translate-y-[-5px] hover:shadow-lg">
                <Link
                 href={`/services/68585f0e2304ec980b035043`}
                >
                read more
              </Link>
              </motion.span>
            </motion.p>
          </div>
          <motion.div whileInView={{ x:[-100,0],opacity:[0,1] }} transition={{ duration: 1 , ease:"backOut"}} className="group overflow-hidden rounded-xl shadow-lg">
            <Image
              src="/img/cleaning.jpg"
              alt="House Cleaning Service"
              width={1200}
              height={200}
              className="rounded-xl transform transition-transform duration-500 
                         group-hover:scale-110"
              priority
            />
          </motion.div>
        </div>
        <motion.p 
  className="text-center mt-8"
  whileInView={{ y: [50, 0], opacity: [0, 1] }}
  transition={{ duration: 0.5, ease: "backOut" }}
>
  <Link 
    className="inline-flex items-center gap-2 text-white text-lg font-medium
              bg-[#545454] px-8 py-3 rounded-xl
              shadow-md hover:shadow-xl
              transform transition-all duration-300
              hover:bg-[#6C9FF8] hover:-translate-y-1
              focus:outline-none focus:ring-2 focus:ring-[#6C9FF8] focus:ring-offset-2"
    href={`./services`}
  >
    View all services
    <svg 
      className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" 
      fill="none" 
      stroke="currentColor" 
      viewBox="0 0 24 24"
    >
      <path 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        strokeWidth={2} 
        d="M9 5l7 7-7 7"
      />
    </svg>
  </Link>
</motion.p> 
      </main>
    </>
  );
}
