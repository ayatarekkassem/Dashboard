"use client";
// import Link from 'next/link';
// import { useRouter } from 'next/router';
import products from '../../data/products';
import { useCart } from '@/app/context/CartContext';
// import { useRouter } from 'next/router';
import {CiShoppingCart} from "react-icons/ci";
  import { useState, useEffect } from 'react';
import Image from "next/image";
import { IoMdSearch } from "react-icons/io";
import {FaRegStar} from "react-icons/fa"

export default function ShopProducts() {
    //  const router = useRouter();
    //   const { id } = router.query;
    //   const product = products.find((p) => p.id === id);
    //   const { addToCart } = useCart();
    //   const [qty, setQty] = useState(1);
    
    //   if (!product) return <p>Loading...</p>;
      const { addToCart } = useCart();

       // Search products
    const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase())
  );
  return (
   
    <div>
       <div className="md:flex items-center justify-between p-[1rem] rounded-[20px] bg-[#223662]">
        <div>
          <h4 className="font-600 mb-3">Shop</h4>
        
        <ol className="flex items-center  gap-[20px]">
          <li className="text-[#7c8fac]">Home</li>
          <li className="text-[#7c8fac]">Shop</li>
        </ol>
        </div>
	<div>
          {/* <img src="https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/breadcrumb/ChatBc.png" alt="" width={200} height={100} /> */}
        </div>
	    </div>

   <div className="md:flex items-center justify-between p-[1rem]">
      <h3>Products</h3>
       <form className="mt-[10px] relative"> 
       <input
         type="text"
         placeholder="Search products..."
         value={searchTerm}
         onChange={(e) => setSearchTerm(e.target.value)}
         className=" mb-[10px] p-[5px] w-[300px] bg-[#202936] border border-[#333f55] text-[#7c8fac] pl-[3rem] outline-none rounded-sm"    />
       <IoMdSearch className="shopList-svg pl-[1rem] text-[#7c8fac] absolute top-[50%] text-[2rem] ml-[1rem]"/>
       </form>
   </div>

      <div className=" md:flex md:justify-between flex-wrap gap-3 p-[10px]">
        {filteredProducts.map((product) => (
        <div key={product.id}  className='w-[30%] mb-[20px]' >
          <div className="relative">
              <img src={product.image} alt="" width="200" height="200" className="w-[100%] rounded-full  mb-[4px]"/>
              
	        </div>
           
          <div className="flex justify-between">
	          {/* <Link href={`/product/${product.id}`}> */}
              <h3 className="text-[1rem]">{product.title}</h3>
            {/* </Link> */}
          <button onClick={() => addToCart(product)} className="w-[25px] h-[25px] p-[5px] bg-[#5d87ff] text-[#fff] rounded-[9px]" ><CiShoppingCart className="text-[#fff]"/></button>
        </div>
        <div className=" md:flex justify-between items-center">
          <ul className="list-unstyled md:flex">
            <li className="text-[20px] mr-[20px]"><span>$</span>{product.newPrice}</li>
            <li className="text-[16px] line-through mt-[4px] text-[#7c8fac] "><span>$</span>{product.oldPrice}</li>
	        </ul>
          <div className="flex gap-1">
            <FaRegStar className="text-[#ffae1f]" />
            <FaRegStar className="text-[#ffae1f]" />
            <FaRegStar  className="text-[#ffae1f]"/>
            <FaRegStar  className="text-[#ffae1f]"/>
            <FaRegStar className="text-[#ffae1f]" />
          </div>
        </div>

        </div>
          ))}   
      </div>

    </div>
  );
}
