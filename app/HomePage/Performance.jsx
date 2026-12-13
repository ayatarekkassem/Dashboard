'use client';
import React from "react";

export default function Performance() {
  
    return (
   	<div>
	    <div>
	      <h3 className="text-[18px] text-[#eaeff4] mb-[5px] font-semibold text-center">Product Performances</h3>
	      <p className="text-[14px] text-[#7c8fac] text-center mb-[7px]">What Impacts Product Performances</p>
   	   </div>
	
	  <table className="w-[100%] text-left text-[#7c8fac]">
		<tr>
		<th className="p-[7px]">Assigned</th>
		<th className="p-[7px]">Progress</th>
		<th className="p-[7px]">Priority</th>
		<th className="p-[7px]">Budget</th>
		</tr>
		<tr>
			<td className="p-[7px]">
		   <div className="flex gap-2">
		      <img src="https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/products/product-1.jpg" alt="" width={20} height={20} className="rounded-full w-[30px] h-[30px]" />
		      <div>
			<h4 className="rounded-[7px] text-[#fff] mb-1 ">Minecraf App</h4>
			<p className="text-[.75rem]">Jason Roy</p>
		      </div>
		  </div> 
		</td>
		<td className="p-[7px]"><p>73.2%</p></td>
		<td className="p-[7px]"><span>Low</span></td>
		<td className="p-[7px]">$3.5K</td>
		</tr>
		<tr>
				<td className="p-[7px]">
		   <div className="flex gap-2">
		      <img src="https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/products/product-2.jpg" alt="" width={20} height={20}  className="rounded-full w-[30px] h-[30px]"/>
		      <div>
			<h4 className="rounded-[7px] text-[#fff] mb-1 ">Web App Project</h4>
			<p className="text-[.75rem]">Mathew Flintoff</p>
		      </div>
		  </div> 
		</td>
		<td className="p-[7px]"><p>56.8%</p></td>
		<td className="p-[7px]"><span>Medium</span></td>
		<td className="p-[7px]">$3.5K</td>
		</tr>
		<tr>
			<td className="p-[7px]">
		   <div className="flex gap-2">
		      <img src="https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/products/product-3.jpg" alt="" width={20} height={20}  className="rounded-full w-[30px] h-[30px]"/>
		      <div>
			<h4 className="rounded-[7px] text-[#fff] mb-1 ">Modernize Dashboard</h4>
			<p className="text-[.75rem]">Anil Kumar</p>
		      </div>
		  </div> 
		</td>
		<td className="p-[7px]"><p>25%</p></td>
		<td className="p-[7px]"><span>Very Heigh</span></td>
		<td className="p-[7px]">$3.5K</td>
		</tr>
		<tr>
			<td className="p-[7px]">
		   <div className="flex gap-2">
		      <img src="https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/products/product-4.jpg" alt="" width={20} height={20}  className="rounded-full w-[30px] h-[30px]" />
		      <div>
			<h4 className="rounded-[7px] text-[#fff] mb-1">Dashboard Co</h4>
			<p className="text-[.75rem]">George Cruize</p>
		      </div>
		  </div> 
		</td>
		<td className="p-[7px]"><p>25%</p></td>
		<td className="p-[7px]"><span>Very Heig</span></td>
		<td className="p-[7px]">$3.5K</td>
		</tr>
	  </table>
	</div>
    );
  }
  
