"use client"
import React, { useState } from "react";

export default function page({ params }) {
  let title = params.book;
  //replace from % to space
  title = title.replace(/%20/g, " ");
  title = title.replace(/%7C/g, "and");

  let [customerDetaile,setCustomerDetaile]= useState({
    serviceName:"",
    fullName:"",
    number:"",
    email:"",
    address:"",
    serviceDate:"",
    msg:""

  })
  let [temp, settemp]= useState(null);
  return (
    <>
      <main className="mt-20 p-5 flex flex-col items-center rounded-2xl bg-gray-800 shadow-2xl mb-5 w-full md:w-[95vw] mx-auto ">
        <div className=" text-center m-5 font-sans text-white text-3xl font-bold ">
          <h1>{title}</h1>
        </div>

        <form className="inline-flex gap-5 flex-col justify-center items-center">
          <div className="w-120">
          <label className="text-xl p-2 block text-white" htmlFor="serviceName">service Name:</label>
          <input className="h-10 w-full p-5 rounded-xl bg-gray-400" type="text" name="serviceName" value={title} readOnly />
          </div>
          <div className="w-120">
           <label className="block p-2 text-xl text-white" htmlFor="fullName" >Full Name:</label>
          <input className="h-10 w-full p-5 rounded-xl bg-gray-400" type="text" name="fullName" id="fullName" placeholder="enter your full name" required/>
          </div>

          <div className="w-120">
           <label className="block p-2 text-xl text-white" htmlFor="number">Phone Number:</label>
          <input
  className="h-10 w-full p-5 rounded-xl bg-gray-400"
  type="tel"
  name="number"
  id="number"
  placeholder="enter your contact number"
  required
/>
          </div>
          <div className="w-120">
           <label className=" block p-2 text-xl text-white" htmlFor="email">your email:</label>
          <input className="h-10 w-full p-5 rounded-xl bg-gray-400" type="email" name="email" id="email" placeholder="enter your email" required/>
          </div>
          
          <div className="w-120">
           <label className="block p-2 text-xl text-white" htmlFor="address">Address:</label>
          <input className="h-10 w-full p-5 rounded-xl bg-gray-400" type="text" name="address" id="address" placeholder="enter address here" required/>
          </div>

          <div className="w-120">
            <label className="block p-2 text-xl text-white">Select Date:</label>
            <input type="date" name="serviceDate"  className="h-10 w-full p-5 rounded-xl bg-gray-400" required/>
          </div>

          <div>
           
          <textarea className=" w-120 h-50 px-5 rounded-xl bg-gray-400" type="text" name="msg" id="msg" placeholder="any message" />
          </div>
          <button className="bg-[#64aedc] px-9 py-1 rounded-2xl self-start">
            submit
          </button>
        </form>
          
        
      </main>
    </>
  );
}
