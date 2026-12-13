"use client"
import React from 'react';

export default function Transaction() {
 

  return (
    <div>  
      <ul>
            <li className="flex items-center justify-center gap-[5px]">
              <div><span>09:30</span></div>
              <div className><span className="block w-[12px] h-[12px] rounded-full my-[10px] border"></span><span className="w-[2px] h-[100%] bg-[#fff]"></span></div>
              <div><p>Payment received from John Doe of $385.90</p></div>
            </li>
             <li className="flex items-center justify-center gap-[5px]">
              <div><span>10:00 am</span></div>
              <div className><span className="block w-[12px] h-[12px] rounded-full my-[10px] border"></span><span className="w-[2px] h-[100%] bg-[#fff]"></span></div>
              <div><p>New sale recorded #ML-3467</p></div>
            </li>
             <li className="flex items-center justify-center gap-[5px]">
              <div><span>12:00 am</span></div>
              <div className><span className="block w-[12px] h-[12px] rounded-full my-[10px] border"></span><span className="w-[2px] h-[100%] bg-[#fff]"></span></div>
              <div><p>Payment was made of $64.95 to Michael</p></div>
            </li>
             <li className="flex items-center justify-center gap-[5px]">
              <div><span>9:30 am</span></div>
              <div className><span className="block w-[12px] h-[12px] rounded-full my-[10px] border"></span><span className="w-[2px] h-[100%] bg-[#fff]"></span></div>
              <div><p>New sale recorded #ML-3467</p></div>
            </li>
             <li className="flex items-center justify-center gap-[5px]">
              <div><span>9:30 am</span></div>
              <div className><span className="block w-[12px] h-[12px] rounded-full my-[10px] border"></span><span className="w-[2px] h-[100%] bg-[#fff]"></span></div>
              <div><p>New Arrival recorded #ML-3467</p></div>
            </li>
             <li className="flex items-center justify-center gap-[5px]">
              <div><span>12:00 am</span></div>
              <div className><span className="block w-[12px] h-[12px] rounded-full my-[10px] border"></span><span className="w-[2px] h-[100%] bg-[#fff]"></span></div>
              <div><p>Payment Done</p></div>
            </li>
      </ul>
      </div>

  )
}