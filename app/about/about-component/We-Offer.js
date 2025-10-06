import React from 'react'
import { FaCheck, FaClock, FaShieldAlt, FaTools } from 'react-icons/fa';

export default function WeOffer() {
  return (
    <>
      {/* 3. What We Offer */}
      <section className="py-10 sm:py-14 md:py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 sm:mb-10 md:mb-12 text-gray-800">
            What Makes Us Different
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {[
              { icon: <FaClock className="text-3xl sm:text-4xl mb-4 text-blue-600" />, title: "Fast Booking", desc: "Same-day service available" },
              { icon: <FaShieldAlt className="text-3xl sm:text-4xl mb-4 text-blue-600" />, title: "Verified Pros", desc: "All technicians vetted" },
              { icon: <FaTools className="text-3xl sm:text-4xl mb-4 text-blue-600" />, title: "100+ Services", desc: "From plumbing to smart home installs" },
              { icon: <FaCheck className="text-3xl sm:text-4xl mb-4 text-blue-600" />, title: "Happiness Guarantee", desc: "We'll make it right" },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white p-6 sm:p-8 rounded-xl shadow-sm text-center hover:shadow-md transition-shadow flex flex-col items-center h-full"
              >
                {item.icon}
                <h3 className="text-lg sm:text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm sm:text-base">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}