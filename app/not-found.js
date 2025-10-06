import React from 'react'
import FuzzyText from '@/reactBits/FuzzyText/FuzzyText';

export default function NotFound() {
  return (
  <>
  <div className=' flex justify-center items-center h-190 bg-gray-800'>

  <FuzzyText 
    fontSize={100}
    fontWeight={700}
    color='white'
    enableHover={true}
    baseIntensity={0.3}
    hoverIntensity={0.7}
>
  404||
  
</FuzzyText>
<FuzzyText 
    fontSize={100}
    fontWeight={700}
    color='white'
    enableHover={true}
    baseIntensity={0.3}
    hoverIntensity={0.7}
>
 Page Not Found
  
</FuzzyText>
  </div>
 
  </>

  )
}
