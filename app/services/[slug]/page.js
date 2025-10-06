"use client"
import FAQ from '../services-component/FAQ'
import Work from '../services-component/work'
import Image from 'next/image';
import React,{use,useState,useEffect} from 'react';
import Link from 'next/link';
import {motion} from "motion/react"

export default function page({ params }) {
const actualeSlug = use(params)
 const [service, setService] = useState(null);

  useEffect(() => {
    async function fetchService() {
      try {
        const res = await fetch(`http://localhost:3000/API/oneService/${actualeSlug.slug}`, { cache: "no-store" });
        const data = await res.json();
        setService(data);
      } catch (err) {
        console.error("Error fetching services:", err);
      }
    }

    fetchService();
    console.log("Service data:", service);
    
  }, [params.slug]);

  return (
    <>
      <div className="mt-15 mx-auto lg:max-w-full max-w-7xl">
        {/* Hero Section */}
     {service && service.coverImage && (
  <>
    <header>
      <motion.div 
      animate={{scale:[0,1], opacity: [0, 1] , y: [-100, 0] }}
      
      transition={{ duration: 0.8 , ease:"backOut" }}
      className="relative w-full h-64 sm:h-80 lg:h-80 lg:rounded-none rounded-lg overflow-hidden">
        <Image
          src={service.coverImage}
          alt={service.serviceName}
          fill
          className="object-cover"
        />
      </motion.div>
    </header>
    <section className="px-4">
      <motion.div animate={{ opacity: [0, 1] }} whileInView={{ opacity: [0, 1] }} transition={{ duration: 1, ease: "backOut" }} className="text-center mt-10">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0ac5b2]">
          {service.serviceName} Services
        </h1>
        <p className="mt-4 text-base sm:text-lg text-gray-600">
          {service.desc}
        </p>
      </motion.div>

      {/* Image & Text Row */}
      <div className="flex flex-col md:flex-row justify-center items-center md:items-start mt-10 gap-6">
        {/* Image */}
        <motion.div
        animate={{ opacity: [0, 1], x: [-50, 0] }}
        whileInView={{ opacity: [0, 1], x: [-50, 0] }}
        transition={{ duration: 1, ease: "backOut" }}
        className="relative w-full md:w-[45%] h-72 sm:h-80 md:h-96 rounded-2xl overflow-hidden shadow-2xl">
          <Image
            src={service.img}
            alt={service.serviceName}
            fill
            className="object-cover"
          />
        </motion.div>

        {/* Text Content */}
        <motion.div
        animate={{ opacity: [0, 1], x: [50, 0] }}
        whileInView={{ opacity: [0, 1], x: [50, 0] }}
        transition={{ duration: 1, ease:"backOut" }} 
        className="w-full md:w-[50%] text-[20px] leading-10 text-gray-700 py-2 flex flex-col">
          <p>
            {service.detailedDesc}
          </p>

          <Link
            href={`/booking/${service.serviceName}`}
            className="w-fit mt-15 px-6 py-2 rounded-[8px] bg-[#0ac5b2] text-white shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-blue-100 hover:scale-99"
          >
            Book now
          </Link>
        </motion.div>
      </div>
    </section>
  </>
)}
        
      </div>
<Work />
<FAQ />
    </>
  );
}

