"use client";
import { useCart } from "@/components/CartProvider";
import { FaRegStar} from "react-icons/fa6";
import { TiShoppingCart } from "react-icons/ti";
const productData = [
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
  const id = params.id;
  const product = productData[id];
  const { addToCart } = useCart();

  return (
    <div className="flex gap-10">
      <img src={product.img} className="w-96 rounded-lg" />

      <div>
	<div>{product.stock}</div>
        <h4 className="text-4xl font-bold">{product.title}</h4>
	<p className="mt-4 text-gray-400">{product.desc}</p>
         <div className="flex gap-1 items-center">
                <p>${product.price}</p>
		<p className="text-[#f2f2f2] line-through">${product.oldPrice}</p>
	  </div>
         <div className="flex items-center"><FaRegStar className="text-[#ffae1f]" /><FaRegStar className="text-[#ffae1f]"  /><FaRegStar className="text-[#ffae1f]"  /><FaRegStar className="text-[#ffae1f]"  /><FaRegStar className="text-[#ffae1f]"  /><span>(236 reviews)</span></div>

        <button
          onClick={() => addToCart(product)}
          className="mt-6 bg-[#7ba9b8] px-6 py-3 rounded"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
