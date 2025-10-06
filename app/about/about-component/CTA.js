import Link from 'next/link'
import React from 'react'

export default function CTA() {
  return (
    <>
     {/* 5. CTA */}
      <section className="py-14 sm:py-20 bg-blue-700 text-white">
        <div className="container mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">
            Ready to Experience Hassle-Free Home Services?
          </h2>
          <p className="text-base sm:text-lg md:text-xl mb-6 sm:mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied homeowners who trust EezMetro for all their home service needs.
          </p>
          <Link
            href={"/services"}
            className="inline-block bg-white text-blue-700 font-bold py-3 px-6 sm:px-8 rounded-full hover:bg-gray-100 transition-colors shadow-lg text-base sm:text-lg"
          >
            Book Now
          </Link>
        </div>
      </section>
    </>
  )
}