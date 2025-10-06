import React from 'react'
import { FaUserTie } from 'react-icons/fa';

export default function Team() {
  return (
    <>
      {/* 4. Our Team */}
      <section className="py-10 sm:py-14 md:py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 sm:mb-10 md:mb-12 text-gray-800">
            Meet Our Team
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
            {[
              { name: "Alex Chen", role: "Founder & CEO", exp: "15+ years in home services" },
              { name: "Maria Garcia", role: "Operations Lead", exp: "Quality assurance specialist" },
              { name: "James Wilson", role: "Tech Director", exp: "Smart home integration expert" },
              { name: "Sarah Johnson", role: "Customer Success", exp: "Your dedicated support contact" },
            ].map((member, index) => (
              <div key={index} className="text-center flex flex-col items-center">
                <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 mb-4 bg-blue-100 rounded-full flex items-center justify-center">
                  <FaUserTie className="text-3xl sm:text-4xl md:text-5xl text-blue-600" />
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold">{member.name}</h3>
                <p className="text-blue-600 mb-1 sm:mb-2 text-sm sm:text-base">{member.role}</p>
                <p className="text-gray-600 text-xs sm:text-sm">{member.exp}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}