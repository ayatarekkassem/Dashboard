
import React from 'react';
import { FaFacebook } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";

		export default function Footer() {
		
		  return(		
		<footer className="my-4">
			<div className="container-fluid">
		   <div className="md:flex justify-between pb-[15px]">
			<div>
				<h5 className="font-semiBold text-[1rem] mb-[30px]">Applications</h5>
				<ul>
					<li className="text-[rgb(124,143,172)] text-[1rem]">Kanban</li>
					<li className="text-[rgb(124,143,172)] text-[1rem]">Invoice List</li>
					<li className="text-[rgb(124,143,172)] text-[1rem]">eCommerce</li>
					<li className="text-[rgb(124,143,172)] text-[1rem]">Chat</li>
					<li className="text-[rgb(124,143,172)] text-[1rem]">Calendar</li>
					<li className="text-[rgb(124,143,172)] text-[1rem]">Blog</li>
				</ul>
			</div>
			<div className="col">
				<h5 className="font-semiBold text-[1rem] mb-[30px]">Forms</h5>
				<ul>
					<li className="text-[rgb(124,143,172)] text-[1rem]">Form Basic</li>
					<li className="text-[rgb(124,143,172)] text-[1rem]">Form Horizontal</li>
					<li className="text-[rgb(124,143,172)] text-[1rem]">Form Wizard</li>
					<li className="text-[rgb(124,143,172)] text-[1rem]">Form Validation</li>
					<li className="text-[rgb(124,143,172)] text-[1rem]">Quill Editor</li>
				</ul>
			</div>
			<div className="col1">
				<h5 className="font-semiBold text-[1rem] mb-[30px]">Tables</h5>
				<ul>
					<li className="text-[rgb(124,143,172)] text-[1rem]">Basic Table</li>
					<li  className="text-[rgb(124,143,172)] text-[1rem]">Table Dark Basic</li>
					<li  className="text-[rgb(124,143,172)] text-[1rem]">Table Sizing</li>
					<li  className="text-[rgb(124,143,172)] text-[1rem]">Coloured Table</li>
					<li  className="text-[rgb(124,143,172)] text-[1rem]">Basic Initialisation</li>
					<li  className="text-[rgb(124,143,172)] text-[1rem]">API</li>
				</ul>
			</div>
			<div className="col1">
				<h5 className="font-semiBold text-[1rem] mb-[30px]">Follow us</h5>
				<ul className="flex gap-2">
					<li className="text-[rgb(124,143,172)] text-[1rem]"><FaFacebook /></li>
					<li className="text-[rgb(124,143,172)] text-[1rem]"><FaTwitter /></li>
					<li className="text-[rgb(124,143,172)] text-[1rem]"><FaInstagram /></li>
				</ul>
			</div>

		   </div>

			<div className="copyright md:flex justify-between p-[15px]">
				<p className="text-[1rem]">All rights reserved by Modernize.</p>
				<p>Produced by <span classname="text-[#5d87ff]">AdminMart.</span></p>
			</div>
		   </div>
		   
		</footer>
	
	)
}