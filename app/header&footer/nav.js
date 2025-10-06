"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import logo from "../../public/logo/logo2.png";
import { Button } from "@/components/ui/button";
import { motion } from "motion/react";
import {
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from '@clerk/nextjs';

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.header 
    animate={{ y: [-20,0] ,opacity: [0, 1] }}
    transition={{ duration: 0.5, ease: "easeInOut" }}
    className="shadow-xl fixed top-0 right-0 left-0 w-full bg-white z-50">
      <div className="flex justify-between items-center px-6 py-4 max-w-7xl mx-auto">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Image
            src={logo}
            alt="Logo"
            width={120}
            height={50}
            className="h-auto w-auto"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-10 items-center text-[17px]">
          <Link href="/" className="hover:text-[#7f57f1] hover:scale-[1.1] duration-300">
            Home
          </Link>
          <Link href="/services" className="hover:text-[#7f57f1] hover:scale-[1.1] duration-300">
            Services
          </Link>
          <Link href="/about" className="hover:text-[#7f57f1] hover:scale-[1.1] duration-300">
            About Us
          </Link>
          <Link href="/contact" className="hover:text-[#7f57f1] hover:scale-[1.1] duration-300" onClick={() => setIsOpen(false)}>
            Contact Us
          </Link>
          {/* <button className="rounded-xl bg-[#7f57f1] text-white px-4 py-2 shadow-xl cursor-pointer">
            Get Started
          </button> */}
         <SignedOut>
              <SignInButton >
                <Button className="bg-[#7f57f1]">Get Started</Button>
              </SignInButton>
              
            </SignedOut>
            <SignedIn>
              <UserButton />
            </SignedIn>
        </nav>

        {/* Mobile Menu Icon */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
                
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden flex flex-col items-center bg-white text-[17px] gap-4 pb-4">
          <Link href="/" onClick={() => setIsOpen(false)}>
            Home
          </Link>
          <Link href="/services" onClick={() => setIsOpen(false)}>
            Services
          </Link>
          <Link href="/about" onClick={() => setIsOpen(false)}>
            About Us
          </Link>
          <Link href="/contact" onClick={() => setIsOpen(false)}>
            Contact Us
          </Link>
          {/* <button className="rounded-xl bg-[#7f57f1] text-white px-4 py-2 shadow-xl ">
            Get Started
          </button> */}

 <SignedOut>
              <SignInButton />
              <SignUpButton>
        <button className="rounded-xl bg-[#7f57f1] text-white px-4 py-2 shadow-xl cursor-pointer hover:bg-[#6c47d9] transition-colors text-base sm:text-lg">
            Get Started
        </button>
              </SignUpButton>
            </SignedOut>
            <SignedIn>
              <UserButton />
            </SignedIn>
        </div>
      )}
    </motion.header>
  );
};

export default Nav;
