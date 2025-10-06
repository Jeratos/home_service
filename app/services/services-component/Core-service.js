"use client"
import Image from 'next/image';
import Link from 'next/link';
import React, { useState, useEffect, Suspense } from 'react'
import { motion } from 'motion/react';

// const services = [
  //   {
    //     img: "/img/painting1.png",
    //     serviceName: "House Painting",
    //     desc: "Interior & exterior wall painting with expert finish",
    //   },
    //   {
      //     img: "/img/cleaning1.png",
      //     serviceName: "House Cleaning",
      //     desc: "Deep cleaning, kitchen, bathroom, and floor sanitization",
      //   },
      //   {
        //     img: "/img/plumbing.png",
        //     serviceName: "Plumbing",
        //     desc: "Leak repair, tap replacement, drain cleaning & fittings",
        //   },
//   {
//     img: "/img/AC-repair1.png",
//     serviceName: "AC Repairing / Cleaning",
//     desc: "Gas refilling, AC servicing, and filter cleaning",
//   },
//   {
  //     img: "/img/electrician.png",
  //     serviceName: "Electrical Work",
//     desc: "Switchboard repair, fan/light fitting, wiring & inverter setup",
//   },
//   {
  //     img: "/img/renovation.png",
  //     serviceName: "Renovation",
  //     desc: "Room remodeling, tiling, bathroom upgrade, wall partitioning",
  //   },
  // ];
  
  
  export default  function CoreService() {
 const [service, setServices] = useState([]);

  useEffect(() => {
    async function fetchService() {
      try {
        const res = await fetch("http://localhost:3000/API/services", { cache: "no-store" });
        const data = await res.json();
        setServices(data);
      } catch (err) {
        console.error("Error fetching services:", err);
      }
    }

    fetchService();
  }, []);
    return (
      
      <>
      {/* Services Section */}
    
    <section className="py-12 bg-white ">
      {/* Section Header */}
      <h2 
        className="text-3xl md:text-4xl h-16 md:h-20 w-full md:w-96 tracking-wider text-center md:text-left 
                  font-semibold text-white bg-[#6C9FF8] rounded-none md:rounded-r-[25px] 
                  mb-8 md:mb-12 flex items-center justify-center md:justify-start pl-0 md:pl-8"
      >
        Our Services
      </h2>

      {/* Services Grid */}
      <div className="px-4 sm:px-6 lg:px-8 w-full max-w-7xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 mx-auto">
        <Suspense fallback={<p className=" font-thin text-black text-center text-3xl">Loading...</p>}>
        { service.map((service, index) => (
          <motion.div 
          key={index}
          animate={{ y: [-50, 1], opacity: [0, 1] }}
          whileInView={{ y: [-100, 1], opacity: [0, 1] }}
          transition={{ duration: 0.8, delay: 0.5, ease: "backOut" }}
          viewport={{ once: true }}
          className="shadow-xl w-full bg-[#D9D9D9] rounded-[24px] overflow-hidden hover:shadow-2xl transition-shadow"
          >
            {/* Service Image */}
            <motion.div className="w-full h-48 sm:h-56 lg:h-64 relative">
              <Image 
                src={service.img} 
                alt={service.serviceName} 
                fill
                className="object-cover"
                
                />
            </motion.div>

            {/* Service Content */}
            <div className="p-5 md:p-6">
              <motion.h1 
                whileInView={{ x: [-60, 0], opacity: [0, 1] }}
                transition={{ duration: 1, ease: "backOut" }}
                
                className="text-xl md:text-2xl font-bold mb-3 pb-2 border-b-2 border-[#0ac5b2]"
                >
                {service.serviceName}
              </motion.h1>
              
              <motion.p 
                whileInView={{ x: [-60, 0], opacity: [0, 1] }}
                transition={{ duration: 1, ease: "backOut" }}
                
                className="text-sm md:text-base mb-4"
                >
                {service.desc}
              </motion.p>
              
              <div className="flex flex-wrap gap-2 mt-4">
                <Link 
                   href={`/booking/${service.serviceName}`} 
                  className="mr-1 rounded-[8px] px-4 py-2 bg-[#0ac5b2] text-white hover:bg-[#089c8d] transition-colors text-sm md:text-base"
                  >
                  Book now
                </Link>
                <Link 
                  href={`/services/${ service._id}`} 
                  className="mx-1 rounded-[8px] px-4 py-2 text-[#0ac5b2] border border-[#0ac5b2] hover:bg-[#0ac5b2]/10 transition-colors text-sm md:text-base"
                >
                  Learn more
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
        </Suspense>
      </div>
    </section>
    </>
  );
}