"use client";

import Link from "next/link";
import Image from "next/image";
import { FaCheck } from "react-icons/fa";
import { FaXmark } from "react-icons/fa6";

const plans = [
  {
    name: "SILVER",
    price: "Free",
    image:
      "https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/backgrounds/silver.png",
    button: "Choose Silver",
    features: [
      { text: "3 Members", available: true },
      { text: "Single Device", available: true },
      { text: "50GB Storage", available: false },
      { text: "Monthly Backups", available: false },
      { text: "Permissions & Workflows", available: false },
    ],
  },
  {
    name: "BRONZE",
    price: "$4.99",
    image:
      "https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/backgrounds/bronze.png",
    button: "Choose Bronze",
    popular: true,
    features: [
      { text: "5 Members", available: true },
      { text: "Single Device", available: true },
      { text: "80GB Storage", available: true },
      { text: "Monthly Backups", available: false },
      { text: "Permissions & Workflows", available: false },
    ],
  },
  {
    name: "GOLD",
    price: "$9.99",
    image:
      "https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/backgrounds/gold.png",
    button: "Choose Gold",
    features: [
      { text: "10 Members", available: true },
      { text: "Unlimited Devices", available: true },
      { text: "120GB Storage", available: true },
      { text: "Monthly Backups", available: true },
      { text: "Permissions & Workflows", available: true },
    ],
  },
];

export default function Pricing() {
  return (
    <section className="relative min-h-screen overflow-hidden dark:bg-slate-950 bg-[#e9dfdf] text-[#333] dark:text-white">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-blue-600/20 blur-[140px]" />
        <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-cyan-500/20 blur-[140px]" />
      </div>

      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="rounded-3xl border border-slate-700 dark:bg-slate-900/70 dark:text-white bg-[#e9dfdf] text-[#333]  p-8 backdrop-blur-xl">
          <h1 className="text-3xl font-bold md:text-4xl">Pricing</h1>

          <div className="mt-3 flex items-center gap-2 text-sm text-slate-400">
            <Link href="/" className="hover:text-blue-400 transition">
              Home
            </Link>
            <span>/</span>
            <span>Pricing</span>
          </div>
        </div>

        {/* Title */}
        <div className="mx-auto my-16 max-w-3xl text-center">
          <h2 className="text-4xl font-bold leading-tight md:text-5xl">
            Flexible Plans Tailored
            <br />
            to Your Community
          </h2>

          <p className="mt-5 text-slate-400 text-lg">
            Select the perfect plan for your business with flexible pricing,
            secure storage and premium features.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-3xl border transition-all duration-300 hover:-translate-y-3 hover:shadow-2xl
              ${
                plan.popular
                  ? "border-blue-500 dark:bg-slate-900 bg-[#e9dfdf] text-[#333]  shadow-blue-500/20"
                  : "border-slate-700 dark:bg-slate-900/80 bg-[#e9dfdf] text-[#333] hover:border-blue-500"
              }`}
            >
              {plan.popular && (
                <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full dark:bg-blue-600 bg-[#e9dfdf] text-[#333]  px-5 py-2 text-sm font-semibold">
                  Most Popular
                </span>
              )}

              <div className="flex flex-1 flex-col p-8">
                <div className="flex justify-center">
                  <img
                    src={plan.image}
                    alt={plan.name}
                    width={90}
                    height={90}
                    className="transition duration-300 hover:scale-110"
                  />
                </div>

                <h3 className="mt-6 text-center text-xl font-bold tracking-widest">
                  {plan.name}
                </h3>

                <div className="my-6 text-center">
                  <span className="text-5xl font-bold dark:text-[#fff]">{plan.price}</span>

                  {plan.price !== "Free" && (
                    <span className="text-slate-400"> /month</span>
                  )}
                </div>

                <ul className="flex-1 space-y-4">
                  {plan.features.map((feature) => (
                    <li
                      key={feature.text}
                      className="flex items-center gap-3 dark:text-slate-300 dark:text-[#fff] "
                    >
                      {feature.available ? (
                        <FaCheck className="text-green-400" />
                      ) : (
                        <FaXmark className="text-red-500" />
                      )}

                      <span>{feature.text}</span>
                    </li>
                  ))}
                </ul>

                <button
                  className={`mt-8 w-full rounded-xl py-3 font-semibold transition-all duration-300
                  ${
                    plan.popular
                      ? "bg-blue-600 hover:bg-blue-700"
                      : "bg-slate-800 hover:bg-slate-700"
                  }`}
                >
                  {plan.button}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}