import React from "react";

export default function Payment (){
    return(
<div>
        <div>
            <h3 className="text-[18px] mb-[8px] text-[#eaeff4] font-600">Payment Gateways</h3>
            <h5 className="text-[#7c8fac] text-[14px] mb-[30px]">Platform for Income</h5>

            <div className="p-[20px]">
                <div className="flex justify-between items-center mb-[5px] p-[20px]">
                    <div className="bg-[rgba(73, 190, 255, 0.1)] p-[10px] mr-[12px] w-[30px] h-[30px] text-center flex items-center justify-center" ><img src="https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/svgs/icon-paypal2.svg" alt="" width={20} height={20}/></div>
                    <div>
                        <h5 className="font-semibold mb-0">PayPal</h5>
                        <p className="font-semibold mb-0">Big Brands</p>
                    </div>
                    <div><p className="font-semibold mb-0">+$6,235</p></div>
                </div>

                  <div className="flex  justify-between items-center mb-[5px] p-[20px]">
                    <div className="bg-[#0b856f]"><img src="https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/svgs/icon-wallet.svg" alt="" width={20} height={20}/></div>
                    <div>
                        <h5 className="font-600 text-[1rem] mb-[.25rem]">Wallet</h5>
                        <p className="text-[.875rem] mb-0">Bill payment</p>
                    </div>
                    <div><p className="font-semibold mb-0">+$235</p></div>
                </div>

                  <div className="flex  justify-between items-center mb-[5px] p-[20px]">
                    <div className="bg-[#4d3a2a]"><img src="https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/svgs/icon-credit-card.svg" alt="" width={20} height={20}/></div>
                    <div>
                        <h5 className="font-600 text-[1rem] mb-[.25rem]">Credit card</h5>
                        <p className="font-600 text-[1rem] mb-[.25rem]">Money reversed</p>
                    </div>
                    <div><p className="font-semibold mb-0">+$2,235</p></div>
                </div>

                <div className="flex  justify-between items-center mb-[5px] p-[20px]">
                    <div className="bg-[#4b313d]"><img src="https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/svgs/icon-pie2.svg" alt="" width={20} height={20}/></div>
                    <div>
                        <h5 className="font-600 text-[1rem] mb-[.25rem]">Refund</h5>
                        <p className="font-600 text-[1rem] mb-[.25rem]">Bill payment</p>
                    </div>
                    <div><p className="font-semibold mb-0">+$23</p></div>
                </div>
 
                <button className="border border-[#5d87ff] text-[#5d87ff] px-[10px] rounded-[20px]">View all transactions</button>
            </div>
        </div>
    </div>
    )
}