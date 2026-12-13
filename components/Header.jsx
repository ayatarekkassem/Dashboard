'use client';
import { FaBars } from "react-icons/fa6";
import {IoIosSunny} from "react-icons/io";
import {HiOutlineBellAlert} from "react-icons/hi2";
 import Link from 'next/link';
 import { IoSunnyOutline } from "react-icons/io5";
 import { HiOutlineShoppingCart } from "react-icons/hi";
 import { CiBellOn } from "react-icons/ci";
import { useCart } from "@/app/context/CartContext";
import ThemeToggle from "./ThemeToggle";
//  import {ThemeToggle} from "./ThemeToggle";

export default function Header({ setOpen }) {
 const { totalItems } = useCart();

  return (
   <header className="h-16 dark:bg-[#0f172a] dark:text-gray-100  bg-[#e9dfdf] text-[#333] border-b border-gray-800 flex items-center px-4 sticky top-0 z-20">
      <button
        className=" text-gray-300 mr-3"
        onClick={() => setOpen(true)}
      >
        <FaBars size={28} />
      </button>

      <img src="https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/logos/light-logo.svg" alt="logo" width={200} height={50} />

      {/* Right Icons */}
      <div className="ml-auto ">
  <ul className="flex items-center text-[20px] gap-[15px]">
            {/* <li className="cursor-pointer"><IoSunnyOutline /></li> */}
           {/* <li><ThemeToggle theme={theme} setTheme={setTheme} /></li> */}
           <li> <ThemeToggle /></li>
          {/* <li>
        <Link href="/cart" className="relative">
        🛒
        {totalItems > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-500 text-xs px-2 rounded-full">
            {totalItems}
          </span>
        )}
      
      </Link></li>*/}
<li>
  <Link
    href="/cart"
    className="relative inline-block cursor-pointer p-2"
    onClick={() => console.log("Shopping cart clicked")}
  >
    🛒
    {totalItems > 0 && (
      <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-2 rounded-full">
        {totalItems}
      </span>
    )}
  </Link>
</li>
            <li className="cursor-pointer"><CiBellOn /></li>
          
        </ul>
         
      </div>
    </header>
  );
}



