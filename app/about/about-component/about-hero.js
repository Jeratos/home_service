import Image from 'next/image'
import React from 'react'

export default function AboutHero() {
  return (
    <main>
      {/* 1. Hero Section */}
      <section className="relative mt-8 sm:mt-10 bg-gray-900 text-white py-14 sm:py-20 md:py-28">
       
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 leading-tight">
            Who We Are & Why We Serve
          </h1>
          <p className="text-base sm:text-lg md:text-xl max-w-2xl mx-auto">
            At EezMetro, we're revolutionizing home services by combining cutting-edge technology with trusted professionals to deliver unmatched convenience and quality.
          </p>
        </div>
      </section>
    </main>
  )
}