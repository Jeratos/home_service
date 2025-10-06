"use client"

import React from "react";
import Link from "next/link";
import { FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";
import { motion } from "motion/react";
export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <motion.div whileInView={{x:[-50,0], opacity:[0,1]}} transition={{duration:1, ease:"backOut"}}>
            <h2 className="text-[#6C9FF8] text-2xl font-normal mb-4">
              <span className="font-light">EEZMETRO</span>.com
            </h2>
            <p className="text-gray-400">
              Your trusted partner for home services
            </p>
          </motion.div>

          {/* Quick Links */}
          <div>
            <motion.h3 
            whileInView={{x:[-50,0], opacity:[0,1]}} transition={{duration:1, ease:"backOut"}}
            className="text-lg font-semibold mb-4">Quick Links</motion.h3>
            <ul className="space-y-2">
              <motion.li whileInView={{y:[-50,0], opacity:[0,1]}} transition={{duration:0.8, ease:"backOut"}}>
                <Link href="/" className="hover:text-[#6C9FF8]">
                  Home
                </Link>
              </motion.li>
              <motion.li whileInView={{y:[-50,0], opacity:[0,1]}} transition={{duration:0.8, ease:"backOut"}}>
                <Link href="/services" className="hover:text-[#6C9FF8]">
                  Services
                </Link>
              </motion.li>
              <motion.li whileInView={{y:[-50,0], opacity:[0,1]}} transition={{duration:0.8, ease:"backOut"}}>
                <Link href="/about" className="hover:text-[#6C9FF8]">
                  About Us
                </Link>
              </motion.li>
              <motion.li whileInView={{y:[-50,0], opacity:[0,1]}} transition={{duration:0.8, ease:"backOut"}}>
                <Link href="/contact" className="hover:text-[#6C9FF8]">
                  Contact Us
                </Link>
              </motion.li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <motion.h3 
            whileInView={{x:[-50,0], opacity:[0,1]}} transition={{duration:1, ease:"backOut"}}
            className="text-lg font-semibold mb-4">Connect With Us</motion.h3>
            <motion.div
            whileInView={{y:[-50,0], opacity:[0,1]}} transition={{duration:1, ease:"backOut"}}
            className="flex space-x-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#5e64d6] text-[#5e64d6] md:text-white"
              >
                <FaFacebook size={25} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#6C9FF8] text-[#6C9FF8] md:text-white"
              >
                <FaTwitter size={25} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-red-500 text-red-500 md:text-white"
              >
                <FaInstagram size={25} />
              </a>
            </motion.div>
          </div>
        </div>

        <motion.div whileInView={{y:[50,0], opacity:[0,1]}} transition={{duration:0.8, ease:"backOut"}}  className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>
            &copy; {new Date().getFullYear()} EEZMETRO.com. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
