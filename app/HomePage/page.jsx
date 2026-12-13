"use client"
import React from 'react';
import Expense from './Expense';
import Sales from './Sales';
import Updates from './Updates';
import Monthly from './Monthly';
import Weekly from './Weekly';
import Yearly from './Yearly';
import Payment from './Payment';
import Transaction from './Transaction';
import Performance from './Performance';

export default function HomePage() {
 

  return (
    <div>
        <div className="md:flex">
                <div className="md:w-[60%] dark:bg-[#25324a] bg-[#e9dfdf] text-[#333]  p-3 rounded h-[100%] mb-[15px]">
                  <div className="md:flex sm:text-center">
                    <div className="info">
                      <div className="flex">
                        <div className="mr-[4px]"><img src="https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/profile/user-1.jpg" alt="" width={25} height={25} className="rounded-full" /></div>
                        <div><p>Welcome back Mathew Anderson!</p></div>
                      </div>			
                        <ul className="flex mt-[20px] gap-[20px]">
                          <li>
                            <h4>$2,340</h4>
                            <p>Today’s Sales</p>
                            </li>
                            <li>
                            <h4>35%</h4>
                            <p>Overall Performance</p>
                          </li>
                        </ul>
                      
                    </div>
                    <div className="image"><img src="https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/backgrounds/welcome-bg.svg" alt="" width={200} height={200}/></div>
                  </div>
                </div>
                <div className="md:w-[20%] h-[340px] text-center mb-[15px]">
                    <h4 className="font-600 text-[20px] dark:text-[#fff] text-[#333]">$10,230</h4>
                    <p>Expense</p>
                    <Expense />
                </div>
                <div className="md:w-[20%] h-[340px] text-center mb-[15px]">
                  <h4  className="font-600 text-[20px] dark:text-[#fff] text-[#333]">$65,432</h4>
                  <p>Sales</p>
                  <Sales />
                </div>
        </div>
        {/*  */}

        <div className="md:flex justify-between text-center">
          {/* <div className="w-[30%]"><h3 className="text-[18px] dark:text-[#eaeff4] text-[#333] mb-[8px] font-semibold">Revenue Updates</h3><p className="text-[14px] text-[#7c8fac]">Revenue Updates</p><Updates /></div> */}
          
           
          <div className="md:w-[30%]  mb-[15px]"><h3 className="text-[18px] dark:text-[#eaeff4] text-[#333] mb-[10px] font-semibold">Revenue Updates</h3><p className="text-[14px] dark:text-[#7c8fac]  text-[#333]">Overview of Portfolio</p><Updates /></div>
          <div className="md:w-[30%]  mb-[15px]"><h3 className="text-[18px] dark:text-[#eaeff4] text-[#333] mb-[10px] font-semibold">Sales Overview</h3><p className="text-[14px] dark:text-[#7c8fac] text-[#333]">Every Month</p><Sales /></div>
          <div className="md:w-[30%] mb-[15px]"><h3 className="text-[18px] dark:text-[#eaeff4] text-[#333] mb-[10px] font-semibold">Monthly Earnings</h3><p  className="text-[14px] dark:text-[#7c8fac] text-[#333]">$6,820</p><Monthly /></div>
        </div>
        {/*  */}
        
        <div className="md:flex justify-between mt-[90px] text-center">
          <div className="md:w-[30%] mb-[15px]"><h3 className="text-[18px] dark:text-[#eaeff4] text-[#333] mb-[10px] font-semibold">Weekly Stats</h3><p className="text-[14px] text-[#7c8fac]">Average sales</p><Weekly /></div>
          <div className="md:w-[30%] mb-[15px]"><h3 className="text-[18px] dark:text-[#eaeff4] text-[#333] mb-[10px] font-semibold">Yearly Sales</h3><p className="text-[14px] text-[#7c8fac]">Every month</p><Yearly /></div>
          <div className="md:w-[30%] mb-[15px]"><Payment /></div>
        </div>
        {/*  */}

         <div className="md:flex justify-between mt-[90px]">
          <div className="md:w-[30%] mb-[15px]"><h3 className="text-[18px] dark:text-[#eaeff4] text-[#333] mb-[10px] font-semibold text-center">Recent Transactions</h3><p className="text-[14px] text-[#7c8fac] text-center">How To Secure RecentTransactions</p><Transaction /></div>
          <div className="md:w-[65%] mb-[15px]"><Performance /></div>
        </div>
        {/*  */}
    </div>
  );
}
