import React from 'react'
import Image from 'next/image';
import { FaCheck } from 'react-icons/fa';

export default function Mission() {
  return (
    <>
      {/* 2. Our Mission */}
      <section className="py-10 sm:py-14 md:py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 sm:mb-10 md:mb-12 text-gray-800">
            Why We Started
          </h2>
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="w-full">
              <div className="relative w-full h-56 sm:h-72 md:h-80 lg:h-96">
                <Image 
                  src="/founder-story.jpg"
                  alt="EezMetro founder"
                  fill
                  className="rounded-lg shadow-xl object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
              </div>
            </div>
            <div>
              <p className="text-base sm:text-lg mb-3 sm:mb-4 text-gray-600">
                After experiencing the frustration of unreliable home services firsthand, our founder set out to create EezMetro in 2018 with one goal: to make home maintenance completely stress-free.
              </p>
              <p className="text-base sm:text-lg mb-4 sm:mb-6 text-gray-600">
                We solve the homeowner's dilemma of finding quality service providers who show up on time, charge fair prices, and stand behind their work.
              </p>
              <div className="space-y-3">
                <div className="flex items-center">
                  <FaCheck className="text-green-500 mr-3 flex-shrink-0" />
                  <span className="font-medium">Trust: Background-checked professionals</span>
                </div>
                <div className="flex items-center">
                  <FaCheck className="text-green-500 mr-3 flex-shrink-0" />
                  <span className="font-medium">Quality: Rigorous service standards</span>
                </div>
                <div className="flex items-center">
                  <FaCheck className="text-green-500 mr-3 flex-shrink-0" />
                  <span className="font-medium">Affordability: Upfront pricing</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}