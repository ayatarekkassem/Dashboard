"use client";

import { useCart } from "@/app/context/CartContext";

export default function Checkout() {
  const { cart, updateQty, removeFromCart } = useCart();

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );

  const shipping = 0;
  const total = subtotal + shipping;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6  rounded-lg  dark:bg-gray-600 dark:text-white  bg-[#e9dfdf] text-[#333]">

      {/* ================= LEFT SIDE ================= */}
      <div className="lg:col-span-2 space-y-6">

        {/* -------- CART ITEMS -------- */}
        <div className="  dark:bg-gray-600 dark:text-white  bg-[#e9dfdf] text-[#333] rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Cart Items</h2>

          {cart.length === 0 && (
            <p className="text-gray-400">Your cart is empty.</p>
          )}

          <div className="space-y-4">
            {cart.map(item => (
              <div
                key={item.id}
                className="flex items-center justify-between   dark:bg-gray-600 dark:text-white  bg-[#e9dfdf] text-[#333] p-4 rounded"
              >
                <div>
                   <img
                  src={item.image}
                  alt={item.title}
                  width={80}
                  height={80}
                  className="rounded"
                />
                  <p className="font-medium">{item.title}</p>
                  <p className="text-sm dark:text-white text-[#333]">${item.price}</p>
                </div>

                <div className="flex items-center gap-3">
                  <input
                    type="number"
                    min="1"
                    value={item.qty}
                    onChange={(e) =>
                      updateQty(item.id, Number(e.target.value))
                    }
                    className="w-16 p-1 rounded bg-transparent text-[#fff] border border-[3f3838]"
                  />

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-400 text-sm"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* -------- BILLING & ADDRESS -------- */}
        <div className="  dark:bg-gray-600 dark:text-white  bg-[#e9dfdf] text-[#333] rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-6">
            Billing & Shipping Address
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input className=" bg-transparent text-[#fff] border border-[3f3838] p-[5px] rounded-[5px]" placeholder="First Name" />
            <input className="bg-transparent text-[#fff] border border-[3f3838] p-[5px] rounded-[5px]" placeholder="Last Name" />
            <input className="bg-transparent text-[#fff] border border-[3f3838] p-[5px] rounded-[5px] md:col-span-2" placeholder="Email Address" />
            <input className="bg-transparent text-[#fff] border border-[3f3838] p-[5px] rounded-[5px] md:col-span-2" placeholder="Street Address" />
            <input className="bg-transparent text-[#fff] border border-[3f3838] p-[5px] rounded-[5px]" placeholder="City" />
            <input className="bg-transparent text-[#fff] border border-[3f3838] p-[5px] rounded-[5px]" placeholder="State" />
            <input className="bg-transparent text-[#fff] border border-[3f3838] p-[5px] rounded-[5px]" placeholder="Postal Code" />
            <input className="bg-transparent text-[#fff] border border-[3f3838] p-[5px] rounded-[5px]" placeholder="Country" />
          </div>
        </div>

        {/* -------- PAYMENT -------- */}
        <div className="  dark:bg-gray-600 dark:text-white  bg-[#e9dfdf] text-[#333] rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-6">Payment Method</h2>

          <div className="space-y-3">
            <label className="flex items-center gap-3 dark:bg-gray-600 dark:text-white  bg-[#e9dfdf] text-[#333] p-4 rounded cursor-pointer">
              <input type="radio" name="payment" defaultChecked />
              <span>Credit / Debit Card</span>
            </label>

            <label className="flex items-center gap-3 dark:bg-gray-600 dark:text-white  bg-[#e9dfdf] text-[#333] p-4 rounded cursor-pointer">
              <input type="radio" name="payment" />
              <span>PayPal</span>
            </label>

            <label className="flex items-center gap-3 dark:bg-gray-600 dark:text-white  bg-[#e9dfdf] text-[#333] p-4 rounded cursor-pointer">
              <input type="radio" name="payment" />
              <span>Cash on Delivery</span>
            </label>
          </div>

          {/* Card details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
            <input className="bg-transparent text-[#fff] border border-[3f3838] p-[5px] rounded-[5px] md:col-span-2" placeholder="Card Number" />
            <input className="bg-transparent text-[#fff] border border-[3f3838] p-[5px] rounded-[5px]" placeholder="Expiry Date (MM/YY)" />
            <input className="bg-transparent text-[#fff] border border-[3f3838] p-[5px] rounded-[5px]" placeholder="CVV" />
          </div>
        </div>
      </div>

      {/* ================= RIGHT SIDE ================= */}
      <div className="  dark:bg-gray-600 dark:text-white  bg-[#e9dfdf] text-[#333] rounded-lg p-6 h-fit">
        <h2 className="text-xl font-semibold mb-6">Order Summary</h2>

        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>${subtotal}</span>
          </div>
          <div className="flex justify-between">
            <span>Shipping</span>
            <span>Free</span>
          </div>
          <hr className="border-gray-700 my-3" />
          <div className="flex justify-between text-lg font-semibold">
            <span>Total</span>
            <span>${total}</span>
          </div>
        </div>

        <button className="w-full mt-6 bg-blue-600 hover:bg-blue-700 py-3 rounded-lg font-semibold">
          Place Order
        </button>
      </div>
    </div>
  );
}
