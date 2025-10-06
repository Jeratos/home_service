import React from 'react'
import ServiceHero from './services-component/Service-hero';
import CoreService from './services-component/Core-service';
import Work from './services-component/work';
import Trust from './services-component/trust';
import FAQ from './services-component/FAQ';
import {Julius_Sans_One} from "next/font/google";


const julius_sans_one = Julius_Sans_One({  // Fixed: Correct variable name and function call
  weight: '400',
  subsets: ['latin'],
  
});
export default function Service() {
  return (
    <>
    <main className={`${julius_sans_one.className}`}>
      <ServiceHero />
      <CoreService />
      <Work />
      <Trust />
      <FAQ />
    </main>
    </>
  )
}
