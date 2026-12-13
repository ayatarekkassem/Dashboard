// "use client";
// import Link from "next/link";
// import { useContext } from "react";
// // import TrendingData from "../Data/TrendingData";
// // import products from "../data/Mens";
// import Image from "next/image";
// // import { useCart } from "../_component/CartContext";
// // import { useCart } from "./CartContext";
// import { FaRegEye } from "react-icons/fa6";
// import { FaRegHeart } from "react-icons/fa";
// import { IoMdSync } from "react-icons/io";
// // import { useCart } from "../_component/CartContext";
// // import { MensData } from "../data/Mens";
// // import {MensData} from "../app/data/Mens";
// import {MensData} from "./data/Mens";
// // import data from '../../app/utils/data';
// import {data} from "./utils/data";
// // import ProductItem from "../_component/ProductItem";
// // import ProductItem from "../_component/ProductItem";
// // import {ProductItem} from "./_component/ProductItem";
// import {useCart} from "./_component/CartContext";

// export default function TestPage({ MensData }) {
//     // const { addToCart } = useCart();
//     const { products , addToCart} = useCart();

//     return (
//         <div className="mens  py-7">
//             <div className="container">
//                 <div className="pb-[30px]">
//                 <nav aria-label="Breadcrumb">
//                 <ol className="flex items-center gap-1 text-sm text-gray-600">
                
//                     <li className="rtl:rotate-180">
//                     <svg
//                         xmlns="http://www.w3.org/2000/svg"
//                         className="size-4"
//                         viewBox="0 0 20 20"
//                         fill="currentColor"
//                     >
//                         <path
//                         fillRule="evenodd"
//                         d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
//                         clipRule="evenodd"
//                         />
//                     </svg>
//                     </li>

//                     <li>
//                     <Link href="/" className="block transition hover:text-gray-700"> Home </Link>
//                     </li>

//                     <li className="rtl:rotate-180">
//                     <svg
//                         xmlns="http://www.w3.org/2000/svg"
//                         className="size-4"
//                         viewBox="0 0 20 20"
//                         fill="currentColor"
//                     >
//                         <path
//                         fillRule="evenodd"
//                         d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
//                         clipRule="evenodd"
//                         />
//                     </svg>
//                     </li>

//                     <li>
//                     <Link href="/womenCoats" className="block transition hover:text-gray-700"> Products </Link>
//                     </li>
//                 </ol>
//                 </nav>
//                 </div>
//                 <h3 className="text-center text-[30px] mb-[10px]">Products</h3>
//                 <div className="womenCoats-items  pb-[30px]">
                    
//                 <div className="products">
//                     <div className="trending-items md:flex md:justify-between flex-wrap">
               
//                     {MensData.map((product) => ( 
//                     //  {data.products.map((product) => ( 
// //  {data.map(product =>(
//         <div  key={product.slug}>
//          <img
//             src={product.image}
//             alt={product.name}
//             className="rounded shadow object-cover h-64 w-full"
//           />
//         <div className="flex flex-col items-center justify-center p-5">
       
//             <h2 className="text-lg">  <Link href={`/product/${product.slug}`}>{product.title}</Link></h2>
//           <p>${product.price}</p>
//           <button className="text-[#222} border-[#222] bg-transparent p-3 rounded-md transition-all duration-75 hover:bg-[#333] hover:text-[#fff]" onClick={() => addToCart(product)}>ADD TO CART</button>

       
//         </div>
       
//         </div>
//     ))}
    
//                     </div>
//                 </div>

                
//                 </div>
//              <div>
//              {/* {data.map((product) => (  */}
//                                     {MensData.map((product) => ( 

//                     <ProductItem product={product} key={product.slug}></ProductItem>
//                 ))}
//              </div>
//             </div>
       
//         </div>
//     )
// }


"use client";

// export default function TestPage() {
    export default function TestPage() {
    return (
        <div>TestPage</div>
    )
}