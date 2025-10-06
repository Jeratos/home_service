import React from 'react';

const steps = [
  {
    title: "Choose a Service",
    description: "Select from 100+ professional home services"
  },
  {
    title: "Pick a Time",
    description: "Book instantly or schedule for later"
  },
  {
    title: "We Show Up",
    description: "Verified professionals arrive on time"
  },
  {
    title: "Enjoy the Clean or Repair",
    description: "Quality guaranteed service"
  }
];

export default function Work() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Get your home services done in just 4 simple steps
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div 
              key={index}
              className="group bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 hover:border-blue-100"
            >
              <div className="flex flex-col items-center text-center">
                {/* Step Number */}
                <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mb-4 0 transition-colors duration-300">
                  <span className="text-2xl font-bold text-blue-600 ">
                    {index + 1}
                  </span>
                </div>
                
                {/* Step Content */}
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600 text-sm md:text-base">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

      
      </div>
    </section>
  );
}