"use client";

import Link from "next/link";
{/*import Image from "next/image";*/}
import { useCart } from "../context/CartContext";
import { FaTrash } from "react-icons/fa";

export default function Cart() {
  const { cart, updateQty, removeFromCart } = useCart();

  const subtotal = cart.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  if (cart.length === 0) {
    return (
      <div className="max-w-4xl mx-auto py-16 px-6 text-center  dark:bg-gray-600 dark:text-white  bg-[#e9dfdf] text-[#333]">
        <h2 className="text-2xl font-semibold mb-4">Your Cart</h2>
        <p className="dark:text-gray-500 mb-6">Your cart is empty.</p>
        <Link
          href="/"
          className="bg-blue-600 dark:text-white px-6 py-3 rounded dark:hover:bg-blue-700 transition"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto py-12 px-6  dark:bg-gray-600 dark:text-white  bg-[#e9dfdf] text-[#333]">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

      <div className="grid md:grid-cols-3 gap-8">
        {/*  Cart Items */}
        <div className="md:col-span-2 space-y-6">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between border rounded-lg p-4 shadow-sm"
            >
              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.title}
                  width={80}
                  height={80}
                  className="rounded"
                />

                <div>
                  <h2 className="font-semibold">{item.title}</h2>
                  <p className="text-gray-500 text-sm">
                    ${item.price}
                  </p>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 text-sm mt-2 flex items-center gap-1"
                  >
                    <FaTrash size={14} />
                    Remove
                  </button>
                </div>
              </div>

              {/* Quantity */}
              <div className="flex items-center gap-3">
                <input
                  type="number"
                  min="1"
                  value={item.qty}
                  onChange={(e) =>
                    updateQty(item.id, Number(e.target.value))
                  }
                  className="w-16 border rounded text-center py-1  bg-transparent"
                />

                <p className="font-semibold">
                  ${(item.price * item.qty).toFixed(2)}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* 📦 Order Summary */}
        <div className="border rounded-lg p-6 shadow-sm h-fit">
          <h3 className="text-xl font-semibold mb-4">
            Order Summary
          </h3>

          <div className="space-y-3">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>

            <div className="flex justify-between">
              <span>Shipping</span>
              <span>Free</span>
            </div>

            <div className="border-t pt-3 flex justify-between font-bold text-lg">
              <span>Total</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
          </div>

          <Link
            href="/checkout"
            className="block mt-6 bg-blue-600 text-white text-center py-3 rounded hover:bg-blue-700 transition"
          >
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </div>
  );
}
