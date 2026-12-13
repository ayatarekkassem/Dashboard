"use client";
import { products } from "../data/products";
import Link from "next/link";
import { useCart } from "../context/CartContext";
import { FaRegStar} from "react-icons/fa6";
import { TiShoppingCart } from "react-icons/ti";

export default function Shop() {
 const { addToCart } = useCart();
 
  return (
    <>
     
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 items-center">
        {products.map(product => (
          <div key={product.id} >
              <div className="p-4 rounded  dark:bg-gray-600 dark:text-white  bg-[#e9dfdf] text-[#333] ">
	      <div>
              <Link href={`/product/${product.id}`}><img src={product.image} className="h-40 mx-auto" /></Link>  
	      </div>
	    <div className="flex justify-between items-center">
	      <h2><Link href={`/product/${product.id}`}>{product.title}</Link></h2>
	       <button
        onClick={() => addToCart(product)}
        className="mt-2 bg-[#7ba9b8] px-2 py-2 rounded-full"
      ><TiShoppingCart /></button>
		</div>
                 
          <div className="flex justify-between items-center">
            <div className="flex gap-2">
                <span className="text-[#333] dak# dark:text-white mr-[7px]">${product.price}</span>
                <span className="text-[#658fa5] dark:text-white  line-through">${product.oldPrice}</span>
            </div>
            <div className="flex gap-1"><span><FaRegStar className="text-[#ffae1f]" /></span><span><FaRegStar className="text-[#ffae1f]"  /></span><span><FaRegStar className="text-[#ffae1f]"  /></span><span><FaRegStar className="text-[#ffae1f]"  /></span><span><FaRegStar className="text-[#ffae1f]"  /></span></div>
            </div>
            </div>
          
          </div>
        ))}
      </div>
    </>
  );
}
