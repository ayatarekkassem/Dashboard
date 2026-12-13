'use client';
import Link from "next/link";
import { FaHome } from "react-icons/fa";
import { IoMdClose } from "react-icons/io";
import { MdOutlineShoppingCart } from "react-icons/md";
import { LuLayoutGrid } from "react-icons/lu";
import { TbLayoutKanban } from "react-icons/tb";
import { GrNotes } from "react-icons/gr";
import { CiPhone } from "react-icons/ci";
import { FaDollarSign } from "react-icons/fa6";
import { IoMdHelpCircleOutline } from "react-icons/io";
import { IoAlertCircleOutline } from "react-icons/io5";
import {FiUserPlus} from "react-icons/fi";
// import SidebarDropdown from "./SidebarDropdown";

export default function Sidebar({ open, setOpen }) {
  return (
    <>
     
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 bg-black/50 z-30 transition-opacity duration-300 
          ${open ? "opacity-100" : "opacity-0 pointer-events-none"}`}
      />

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 z-40 bg-white text-gray-900 dark:bg-gray-900 dark:text-white
        border-r border-gray-800 transition-transform duration-300 
        ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="h-16 px-4 flex items-center justify-between border-b border-gray-800">
	<div>
	  <img src="https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/logos/light-logo.svg" alt="logo" width={200} height={50} />
	
          {/* <h2 className="text-xl font-bold">Modernize</h2> */}
	</div>
          <button className="text-gray-300" onClick={() => setOpen(false)}>
            <IoMdClose  size={28} />
          </button>
        </div>

        <nav className="p-4 space-y-2">
	 		<div className="mb-[10px]">
				{/* Home */}
				<div>
					<h4>Home</h4>
					<ul>
						<li>
							<Link href="/" className="flex items-center gap-3 px-3 py-2  text-[#708f92]  hover:text-[#5d87ff] rounded-lg">
								<MdOutlineShoppingCart /> <span>eCommerce</span>
							</Link>
						</li>
						{/* SidebarDropdown  */}
						<ul className="menu">
  <li className="dropdown">
    <a href="#" className="text-[#708f92]">
      Frontend page ▾
    </a>

    <ul className="dropdown-menu bg-white text-gray-900 dark:bg-gray-900 dark:text-white">
      <li>
        <Link
          href="/about"
          className="flex items-center gap-3 px-3 py-2 text-gray-700 dark:text-gray-300 hover:text-[#5d87ff] rounded-lg"
        >
          About Us
        </Link>
      </li>

      <li>
        <Link
          href="/contact"
          className="flex items-center gap-3 px-3 py-2 text-gray-700 dark:text-gray-300 hover:text-[#5d87ff] rounded-lg"
        >
          Contact Us
        </Link>
      </li>

      <li>
        <Link
          href="/blog"
          className="flex items-center gap-3 px-3 py-2 text-gray-700 dark:text-gray-300 hover:text-[#5d87ff] rounded-lg"
        >
          Blog
        </Link>
      </li>

      <li>
        <Link
          href="/blogDetails"
          className="flex items-center gap-3 px-3 py-2 text-gray-700 dark:text-gray-300 hover:text-[#5d87ff] rounded-lg"
        >
          Blog Details
        </Link>
      </li>
    </ul>
  </li>
</ul>
					</ul>
				</div>
		{/* SidebarDropdown  */}
		<div>
			<h4>APPS</h4>
			<ul>
				<li> <Link href="/kanban" className="flex items-center gap-3 px-3 py-2 text-[#708f92]  hover:text-[#5d87ff] rounded-lg">
            		<TbLayoutKanban /> Kanban
          		</Link>
			</li>
			<li>
			<Link href="/notes" className="flex items-center gap-3 px-3 py-2 text-[#708f92]  hover:text-[#5d87ff] rounded-lg">
            		<GrNotes /> Notes
          		</Link>
			</li>
			

{/* SidebarDropdown  */}
						<ul className="menu">
							<li className="dropdown">
							<a href="#" className="text-[#708f92]">Ecommerce ▾</a>
							<ul className="dropdown-menu">
								<li><Link href="/shop" className="flex items-center gap-3 px-3 py-2 text-[#708f92]  hover:text-[#5d87ff] rounded-lg">
									Shop
								</Link></li>
								<li><Link href="/shopList" className="flex items-center gap-3 px-3 py-2 text-[#708f92]  hover:text-[#5d87ff] rounded-lg">
									Shop List
								</Link></li>
									<li><Link href="/cart" className="flex items-center gap-3 px-3 py-2  text-[#708f92]  hover:text-[#5d87ff] rounded-lg">
									Cart
								</Link></li>
									<li><Link href="/checkout" className="flex items-center gap-3 px-3 py-2 text-[#708f92] hover:text-[#5d87ff] rounded-lg">
									Checkout
								</Link></li>
							</ul>
							</li>
						</ul>



			</ul>
		</div>
		<div>
			<h4>Pages</h4>
			<ul>
				<li>
	<Link href="/pricing" className="flex items-center gap-3 px-3 py-2 text-[#708f92]  hover:text-[#5d87ff] rounded-lg">
            		<FaDollarSign /> Pricing
          	</Link>
			</li>
			<li>
			<Link href="/faq" className="flex items-center gap-3 px-3 py-2 text-[#708f92]  hover:text-[#5d87ff] rounded-lg">
            		<IoMdHelpCircleOutline /> FAQ
          	</Link>
				</li>
			</ul>
		</div>
		<div>
			<h4>Auth</h4>
			<ul>
				<li>	<Link href="/login" className="flex items-center gap-3 px-3 py-2 text-[#708f92]  hover:text-[#5d87ff]rounded-lg">
            		<IoAlertCircleOutline /> Login
          	</Link>
				</li>
				<li>
			<Link href="/register" className="flex items-center gap-3 px-3 py-2 text-[#708f92]  hover:text-[#5d87ff] rounded-lg">
            		<MdOutlineShoppingCart /> Register
          	</Link>
				</li>
				<li>
			<Link href="/forgetPassword" className="flex items-center gap-3 px-3 py-2 text-[#708f92]  hover:text-[#5d87ff] rounded-lg">
            		<MdOutlineShoppingCart /> Forget Password
          	</Link>
			</li>
			</ul>
		</div>

{/*  
<Link href="/shop" className="flex items-center gap-3 px-3 py-2  text-[#708f92]  hover:text-[#5d87ff] rounded-lg">
            		Shop
          		</Link>
<Link href="/checkout" className="flex items-center gap-3 px-3 py-2  text-[#708f92]  hover:text-[#5d87ff] rounded-lg">
            		Checkout
          		</Link>
	  <h4 className=" text-[#708f92] ">Home</h4>
          <Link href="/" className="flex items-center gap-3 px-3 py-2 text-[#708f92]  hover:text-[#5d87ff] rounded-lg">
            <MdOutlineShoppingCart /> eCommerce
          </Link>
	   <div>
	     <select className="bg-transparent text-[#fff] border-0" style={{marginTop:"10px",marginBottom:"10px"}}>
		<option className=" text-[#708f92]" ><LuLayoutGrid />Frontend</option>
		<option value="bb bg-[#0f172a]">
			<Link href="/about" className="flex items-center gap-3 px-3 py-2 text-[#708f92]  hover:text-[#5d87ff] rounded-lg">
            		About Us
          		</Link>
		</option>
		<option value="bb bg-[#0f172a]">
			<Link href="/blog" className="flex items-center gap-3 px-3 py-2  text-[#708f92]  hover:text-[#5d87ff] rounded-lg">
            		Blog
          		</Link>
		</option>
		<option value="bb bg-[#0f172a]">
			<Link href="/blogDetails" className="flex items-center gap-3 px-3 py-2 text-[#708f92] hover:text-[#5d87ff] rounded-lg">
            		Blog Details
          		</Link>
		</option>
	
	    </select>
        
	  </div>
	  <div className="mb-[10px]">
		<h4>APPS</h4>
		  <Link href="/kanban" className="flex items-center gap-3 px-3 py-2 text-[#708f92]  hover:text-[#5d87ff] rounded-lg">
            		<TbLayoutKanban /> Kanban
          	</Link>
			<Link href="/notes" className="flex items-center gap-3 px-3 py-2 text-[#708f92]  hover:text-[#5d87ff] rounded-lg">
            		<GrNotes /> Notes
          	</Link>
			<Link href="/contact" className="flex items-center gap-3 px-3 py-2 text-[#708f92]  hover:text-[#5d87ff] rounded-lg">
            		<CiPhone /> Contact
          	</Link>
		   <div>
	     <select className="bg-transparent border-0" style={{marginTop:"10px",marginBottom:"10px"}}>
		<option className=" text-[#708f92] "><LuLayoutGrid />Ecommerce</option>
		<option value="bb ">
			<Link href="/shop" className="flex items-center gap-3 px-3 py-2  text-[#708f92]  hover:text-[#5d87ff] rounded-lg">
            		Shop
          		</Link>
		</option>
		<option value="bb bg-[#0f172a]">
			<Link href="/" className="flex items-center gap-3 px-3 py-2  text-[#708f92]  hover:text-[#5d87ff] rounded-lg">
            		Details
          		</Link>
		</option>
		<option value="bb bg-[#0f172a]">
			<Link href="/" className="flex items-center gap-3 px-3 py-2  text-[#708f92]  hover:text-[#5d87ff] rounded-lg">
            		List
          		</Link>
		</option>
		<option value="bb bg-[#0f172a]">
			<Link href="/" className="flex items-center gap-3 px-3 py-2  text-[#708f92]  hover:text-[#5d87ff] rounded-lg">
            		Checkout
          		</Link>
		</option>
	    </select>
        
	  </div>
		</div>
		<div className="mb-[10px]">
			<h4 className=" text-[#708f92] ">Pages</h4>
			<Link href="/pricing" className="flex items-center gap-3 px-3 py-2 text-[#708f92]  hover:text-[#5d87ff] rounded-lg">
            		<FaDollarSign /> Pricing
          	</Link>
			<Link href="/faq" className="flex items-center gap-3 px-3 py-2 text-[#708f92]  hover:text-[#5d87ff] rounded-lg">
            		<IoMdHelpCircleOutline /> FAQ
          	</Link>
		</div>
		<div className="mb-[10px]">
			<h4 className=" text-[#708f92] ">AUTH</h4>
			<Link href="/login" className="flex items-center gap-3 px-3 py-2 text-[#708f92]  hover:text-[#5d87ff]rounded-lg">
            		<IoAlertCircleOutline /> Login
          	</Link>
			<Link href="/register" className="flex items-center gap-3 px-3 py-2 text-[#708f92]  hover:text-[#5d87ff] rounded-lg">
            		<MdOutlineShoppingCart /> Register
          	</Link>
			<Link href="/forgetPassword" className="flex items-center gap-3 px-3 py-2 text-[#708f92]  hover:text-[#5d87ff] rounded-lg">
            		<MdOutlineShoppingCart /> Forget Password
          	</Link>
		</div> */}
	  </div>

	<div>
	
	</div>	  

        </nav>
      </aside>
    </>
  );
}
