import Image from "next/image";
import React from "react";
import Link from "next/link";
// import Footer from "../../components/footer"
import Footer from "../../components/Footer"

export default function About (){
    return(
        <div>
        <div className="about-intro py-[20px]  bg-white text-gray-900 dark:bg-gray-900 dark:text-white">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="md:flex justify-between items-center">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                        <div>
                    <h2 className="font-700 text-[30px]  dark:text-white text-gray-900 dark:text-white">Get to know <br />Modernize Dashboard <br />Template</h2>
                    <div className=" mt-4 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-">
                        <button className="px-5 py-3 rounded-xl border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition">Create An Account</button>
                        <button className="text-gray-900 dark:text-white p-[10px] rounded-[12px]">View Open Position</button>
                    </div>
                    </div>
                    {/*  */}
                    <div>
                        <p>Do you need a highly customizable and developer friendly premium bootstrap admin template packed with numerous features? Modernize Bootstrap Admin Template has everything you need. This bootstrap based admin template is designed in accordance with industry standards and best practices to provide you.</p>
                    </div>
                    {/*  */}
                    </div>
                </div>
            </div>
        </div>
        <div className="hassle  py-[50px] mt-[15px]">
            <div className="container-fluid">
                <h2 className="text-center text-[25px] mb-[3rem] font-bold text-white">The hassle-free setup process</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-center text-center">
                    <div className="rounded-[24px]py-[70px]  px-[20px] bg-[#4d3a2a] text-white p-[30px] mt-[10px]">
                       {/* <Image src="https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/frontend-pages/icon-briefcase.svg" alt="" width={40} height={40} className="hassle-img"/>*/}
                        <h4 className="text-[#fff] font-bold text-[18px]">Light & Dark Color Schemes</h4>
                        <p className="text-gray-600 dark:text-gray-400">Choose your preferred visual style effortlessly.</p>
                    </div>
                    <div className=" bg-[rgba(73, 190, 255, 0.1)] rounded-[24px]  py-[70px] px-[20px] text-white p-[30px] mt-[20px]">
                        
                        <h4 className="text-[#fff] font-bold text-[18px]">12+ Ready to Use Application Designs</h4>
                        <p className="text-gray-600 dark:text-gray-400">Instantly deployable designs for your applications.</p>
                    </div>
                    <div className="rounded-[24px] py-[70px] px-[20px] bg-[#23374a] text-white  p-[30px] mt-[20px]">
                         {/* <Image src="https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/frontend-pages/icon-speech-bubble.svg" alt=""  width={40} height={40} className="hassle-img"/>*/}
                        <h4 className="text-[#fff] font-bold text-[18px]">Code Improvements</h4>
                        <p className="text-gray-600 dark:text-gray-400">Benefit from continuous improvements and optimizations.</p>
                    </div>
                     <div className="rounded-[24px]  py-[70px] px-[20px] bg-[#4b313d] text-white p-[30px] mt-[20px]">
                        {/*<Image src="https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/frontend-pages/icon-favorites.svg" alt="	" width={40} height={40} className="hassle-img"/>*/}
                        <h4 className="text-[#fff] font-bold text-[18px]">50+ UI Components</h4>
                        <p className="text-gray-600 dark:text-gray-400">A rich collection for seamless user experiences.</p>
                    </div>
                   
                </div>
            </div>
        </div>

        <div className="metric py-[50px]">
            <div className="container-fluid">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <div>
                        <h2 className="text-white font-semiBold mb-[1rem]">Key metric at a <br />glance</h2>
                        <p className="text-[#658fa5] mb-0">From the year we were founded to the impressive customer base we've built, and the growth percentages that reflect our continuous improvement, these numbers tell our story at a glance. Explore the data that drives our mission and underscores our commitment to excellence.</p>
                    </div>
                    <div className="grid grid-cols-2 gap-8">
                        <div>
                            <div className="mb-[10px]">
                                <h6 className="text-[#5d87ff] font-500 ">Founded</h6>
                                <h3 className="">2019</h3>
                                <p>When we founded Modernize</p>
                            </div>
                            <div className="mb-[10px]">
                                <h6 className="text-[#5d87ff] font-500 ">Customers</h6>
                                <h3> 300K+</h3>
                                <p>Customers on Modernize</p>
                            </div>
                        </div>
                        <div>
                            <div className="mb-[10px]">
                                <h6 className="text-[#5d87ff] font-500 ">Growth</h6>
                                <h3> 1,400%</h3>
                                <p>Revenue growth in 2024</p>
                            </div>
                             <div className="mb-[10px]">
                                <h6 className="text-[#5d87ff] font-500 ">Dashboards</h6>
                                <h3> 25K+</h3>
                                <p>Dashboards built using Modernize</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    

	<div className="about-contact  bg-[#5d87ff] py-9 rounded-md px-4">
	   <div className="container-fluid">
		<div className="flex flex-col md:flex-row items-center justify-between gap-5 text-center md:text-left">
		  {/* <ul>
			<li><Link href="/"><Image src="https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/profile/user-5.jpg" alt="" width={20} height={20} className="rounded-full border-[#333f55]" /></Link></li>
			<li><Link href="/"><Image src="https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/profile/user-2.jpg" alt="" width={20} height={20} className="rounded-full border-[#333f55]"/></Link></li>
		   </ul>*/}
		   <p className="text-white">Save valuable time and effort spent searching for a solution.</p>
		   <button className="text-white font-semibold">Contact Us Now</button>
		</div>
	   </div>
	</div>

	<div className="price py-[50px]">
	     <div className="container-fluid">
	          <h2 className="text-center text-[25px] mb-[3rem] font-bold text-white">111,476+ Trusted developers & <br />many tech giants as well</h2>
	     	  <div className="md:flex justify-between items center gap-2">
                <div className="p-7 rounded-[10px] border border-[#333f55] text-left text-[#7c8fac] mb-[10px]">
                    <h4 className="dark:text-white text-[#333] text-[20px] mb-[17px]">Single Use</h4>
                    <p>Use for single end product which end users can’t be charged for.</p>
                  
                    <p className="mb-[15px] mt-[15px]">$49/ one time pay</p>
                    <ul className="flex flex-col gap-2 text-[12px]">
                        <li>Full source code</li>
                        <li>Documentation</li>
                        <li>Use in SaaS app</li>
                        <li>One Project</li>
                        <li>One Year Technical Support</li>
                        <li>One Year Free Updates</li>
                    </ul>
                    <button className="w-[100%] mt-[15px]  rounded-[10px] bg-[#5d87ff] text-[#fff] p-[10px]">Purchase Now</button>
                </div>
                <div className="p-7 rounded-[10px] border border-[#333f55] text-left text-[#7c8fac] mb-[10px] ">
                    <h4 className="dark:text-white text-[#333] text-[20px] mb-[17px]">Multiple Use</h4>
                    <p>Use for single end product which end users can’t be charged for.</p>
                   
                    <p  className="mb-[15px] mt-[15px]">$89/ one time pay</p>
                    <ul className="flex flex-col gap-2 text-[12px]">
                        <li>Full source code</li>
                        <li>Documentation</li>
                        <li>Use in SaaS app</li>
                        <li>One Project</li>
                        <li>One Year Technical Support</li>
                        <li>One Year Free Updates</li>
                    </ul>
                    <button className="w-[100%] mt-[15px]  rounded-[10px] bg-[#5d87ff] text-[#fff] p-[10px]">Purchase Now</button>
                </div>
                <div className="p-7 rounded-[10px] border border-[#333f55] text-left text-[#7c8fac] mb-[10px]">
                    <h4 className="dark:text-white text-[#333] text-[20px] mb-[17px]">Extended Use</h4>
                    <p>Use for single end product which end users can’t be charged for.</p>
                    
                    <p  className="mb-[15px] mt-[15px]">$299/ one time pay</p>
                    <ul className="flex flex-col gap-2 text-[12px]">
                        <li>Full source code</li>
                        <li>Documentation</li>
                        <li>Use in SaaS app</li>
                        <li>One Project</li>
                        <li>One Year Technical Support</li>
                        <li>One Year Free Updates</li>
                    </ul>
                    <button className="w-[100%] mt-[15px]  rounded-[10px] bg-[#5d87ff] text-[#fff] p-[10px]">Purchase Now</button>
                </div>
                <div className="p-7 rounded-[10px] border border-[#333f55] text-left text-[#7c8fac] mb-[10px]">
                    <h4 className="dark:text-white text-[#333] text-[20px] mb-[17px]">Unlimited Use</h4>
                    <p>Use for single end product which end users can’t be charged for.</p>
                    
                    <p  className="mb-[15px] mt-[15px]">$499/ one time pay</p>
                    <ul className="flex flex-col gap-2 text-[12px]">
                        <li>Full source code</li>
                        <li>Documentation</li>
                        <li>Use in SaaS app</li>
                        <li>One Project</li>
                        <li>One Year Technical Support</li>
                        <li>One Year Free Updates</li>
                    </ul>
                    <button className="w-[100%] mt-[15px]  rounded-[10px] bg-[#5d87ff] text-[#fff] p-[10px]">Purchase Now</button>
                </div>
		 </div>
	     </div>
	</div>

   {/* <Footer /> */}
<Footer />
        </div>
    )
}
