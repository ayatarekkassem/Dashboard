// "use client";
// import { createContext, useContext, useState } from "react";

// const CartContext = createContext();

// export const useCart = () => useContext(CartContext);

// export default function CartProvider({ children }) {
//   const [cart, setCart] = useState([]);
//   const [cartCount , setCartCount] = useState(0);

//   const addToCart = (product) => {
//     setCart([...cart, product]);
//   };

//   return (
//     <CartContext.Provider value={{ cart, addToCart ,cartCount}}>
//       {children}
//     </CartContext.Provider>
//   );
// }

"use client";
import { createContext, useContext, useState } from "react";

const CartContext = createContext(null);

export const useCart = () => useContext(CartContext);

export default function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        cartCount: cart.length, 
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
