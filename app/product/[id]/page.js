"use client";

import { useCart } from "../../context/CartContext";
import { FaRegStar } from "react-icons/fa6";

const products = [
   { id: '1', 
    image:"https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/products/s5.jpg",
     title:"Derma-E",
     price:650,
     oldPrice:900,
     desc:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed ex arcu, tincidunt bibendum felis.",
     stock:"In Stock"
  },
  { id: '2', 
    image:"https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/products/s6.jpg",
     title:"SockSoho",
     price:25,
     oldPrice:31,
     desc:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed ex arcu, tincidunt bibendum felis.",
     stock:"In Stock"
  },
    { id: '3', 
    image:"https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/products/s4.jpg",
     title:"Glossy Solution",
     price:50,
     oldPrice:65,
     desc:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed ex arcu, tincidunt bibendum felis.",
     stock:"In Stock"
  },
  { id: '4', 
    image:"https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/products/s7.jpg",
     title:"Polraid One Step",
     price:150,
     oldPrice:200,
     desc:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed ex arcu, tincidunt bibendum felis.",
     stock:"In Stock"
  },
  { id: '5', 
    image:"https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/products/s9.jpg",
     title:"Orange Glass",
     price:175,
     oldPrice:200,
     desc:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed ex arcu, tincidunt bibendum felis.",
     stock:"In Stock"
  },
  { id: '6', 
    image:"https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/products/s3.jpg",
     title:"Smart Watch",
     price:123,
     oldPrice:137,
     desc:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed ex arcu, tincidunt bibendum felis.",
     stock:"In Stock"
  },
   { id: '7', 
    image:"https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/products/s1.jpg",
     title:"Curology Face wash",
     price:275,
     oldPrice:350,
     desc:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed ex arcu, tincidunt bibendum felis.",
     stock:"In Stock"
  },
  { id: '8', 
    image:"https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/products/s2.jpg",
     title:"Body Lotion",
     price:89,
     oldPrice:99,
     desc:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed ex arcu, tincidunt bibendum felis.",
     stock:"In Stock"
  },
   { id: '9', 
    image:"https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/products/s10.jpg",
     title:"Supercolor 645CL",
     price:210,
     oldPrice:250,
     desc:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed ex arcu, tincidunt bibendum felis.",
     stock:"In Stock"
  },
];

export default function ProductDetails({ params }) {
  const { addToCart } = useCart();

  // FIND PRODUCT BY ID
  const product = products.find((p) => p.id === params.id);


  if (!product) {
    return <p className="p-6">Product not found</p>;
  }

  return (
    <div className="p-6">
      <div className="md:flex gap-10">
        <img src={product.image} className="w-96 rounded-lg mb-[7px]" />

        <div>
          <h5 className="text-green-600">{product.stock}</h5>

          <h4 className="text-4xl font-bold">{product.title}</h4>

          <p className="mt-4 text-gray-400">{product.desc}</p>

          <div className="flex gap-3 items-center mt-2">
            <p className="text-xl font-bold text-[#fff]">${product.price}</p>
            <p className="line-through text-gray-400">${product.oldPrice}</p>
          </div>

          <div className="flex items-center gap-1 mt-2">
            {[...Array(5)].map((_, i) => (
              <FaRegStar key={i} className="text-[#ffae1f]" />
            ))}
            <span>(236 reviews)</span>
          </div>

          <button
            onClick={() => addToCart(product)}
            className="mt-6  bg-[#7ba9b8]  px-6 py-3 rounded text-white"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
