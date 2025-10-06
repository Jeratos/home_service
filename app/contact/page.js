import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaWhatsapp, FaFacebook, FaInstagram, FaLinkedin, FaYoutube } from 'react-icons/fa';
import FAQ from '../services/services-component/FAQ';

export default function Contact() {
  

  return (
    <>
     
      {/* 1. Hero Section */}
      <section className="relative mt-15 bg-gray-900 text-white py-20">
        <div className="absolute inset-0 bg-black/30">
          <div className="absolute inset-0 bg-[url('/contact-hero.jpg')] bg-cover bg-center opacity-30" />
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Get in Touch with EezMetro</h1>
          <p className="text-xl max-w-2xl mx-auto">
            We're here to help! Contact us for service inquiries, bookings, or any questions about your home needs.
          </p>
        </div>
      </section>

      {/* 2. Contact Details */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6 max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">Contact Information</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Phone */}
            <div className="bg-gray-50 p-6 rounded-lg text-center hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaPhone className="text-2xl text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Call Us</h3>
              <p className="text-gray-600 mb-1">Main Line</p>
              <a href="tel:+18005551234" className="text-blue-600 font-medium text-lg hover:underline">(800) 555-1234</a>
              <p className="text-gray-600 mt-3 text-sm">24/7 emergency support available</p>
            </div>

            {/* Email */}
            <div className="bg-gray-50 p-6 rounded-lg text-center hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaEnvelope className="text-2xl text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Email Us</h3>
              <p className="text-gray-600 mb-1">General Inquiries</p>
              <a href="mailto:help@eezmetro.com" className="text-blue-600 font-medium text-lg hover:underline">help@eezmetro.com</a>
              <p className="text-gray-600 mt-3 text-sm">Response within 1 business day</p>
            </div>

            {/* Address */}
            <div className="bg-gray-50 p-6 rounded-lg text-center hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaMapMarkerAlt className="text-2xl text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Visit Us</h3>
              <p className="text-gray-600">
                123 Service Lane<br />
                San Francisco, CA 94107
              </p>
              <p className="text-gray-600 mt-3 text-sm">By appointment only</p>
            </div>

            {/* Hours */}
            <div className="bg-gray-50 p-6 rounded-lg text-center hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaClock className="text-2xl text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Business Hours</h3>
              <p className="text-gray-600">
                <span className="font-medium">Mon-Fri:</span> 7AM - 9PM<br />
                <span className="font-medium">Sat-Sun:</span> 8AM - 8PM
              </p>
              <p className="text-gray-600 mt-3 text-sm">Emergency services 24/7</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Social Media */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-12 text-gray-900">Connect With Us Online</h2>
          <div className="flex justify-center gap-6">
            {[
              { icon: <FaFacebook className="text-3xl" />, name: "Facebook", url: "#" },
              { icon: <FaInstagram className="text-3xl" />, name: "Instagram", url: "#" },
              { icon: <FaLinkedin className="text-3xl" />, name: "LinkedIn", url: "#" },
              { icon: <FaYoutube className="text-3xl" />, name: "YouTube", url: "#" }
            ].map((social, index) => (
              <a 
                key={index}
                href={social.url}
                className="w-16 h-16 rounded-full bg-white shadow-sm flex items-center justify-center hover:bg-blue-50 hover:text-blue-600 transition-colors"
                aria-label={social.name}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </section>

    <FAQ/>

      {/* 5. Emergency CTA */}
      <section className="py-16 bg-blue-700 text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">Need Help Right Away?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            For urgent service requests, call our 24/7 support line
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a 
              href="tel:+18005551234" 
              className="bg-white text-blue-700 font-bold py-4 px-8 rounded-lg hover:bg-gray-100 transition-colors text-lg flex items-center justify-center gap-2"
            >
              <FaPhone /> (800) 555-1234
            </a>
            <a 
              href="#" 
              className="bg-green-600 text-white font-bold py-4 px-8 rounded-lg hover:bg-green-700 transition-colors text-lg flex items-center justify-center gap-2"
            >
              <FaWhatsapp /> WhatsApp Chat
            </a>
          </div>
        </div>
      </section>
    </>
  );
}