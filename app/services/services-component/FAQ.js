import React from 'react'

const faqs = [
  { 
    question: "What’s included in the cleaning?", 
    answer: "Our cleaning services cover dusting, vacuuming, kitchen cleaning, bathroom sanitation, and more. You can customize services as needed!"
  },
  { 
    question: "How do I reschedule a service?", 
    answer: "You can reschedule through your account dashboard or by contacting our support team at least 24 hours in advance."
  },
  { 
    question: "Are your service people background checked?", 
    answer: "Yes! All our professionals undergo background verification and training to ensure safety and top-quality service."
  }
];


export default function FAQ() {
  return (
    <><section className="py-12 bg-gray-100">
    <h2 className="text-3xl font-bold text-center">Frequently Asked Questions</h2>
    <div className="max-w-3xl mx-auto mt-6 space-y-4">
      {faqs.map((faq, index) => (
        <details key={index} className="p-4 border rounded-lg">
          <summary className="text-lg font-semibold cursor-pointer">{faq.question}</summary>
          <p className="mt-2 text-gray-600">{faq.answer}</p>
        </details>
      ))}
    </div>
  </section>
</>
  )
}
