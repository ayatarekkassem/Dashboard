"use client";

import Link from "next/link";
import { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa6";

const faqData = [
  {
    question: "What is an Admin Dashboard?",
    answer:
      "An Admin Dashboard is the backend interface of a website or application that helps administrators manage content, users, analytics, settings, and much more from one place.",
  },
  {
    question: "What should an admin dashboard template include?",
    answer:
      "A good admin dashboard should include authentication, charts, tables, forms, reusable UI components, responsive layouts, dark mode, and clean code structure.",
  },
  {
    question: "Why should I buy admin templates from Wrappixel?",
    answer:
      "Wrappixel templates are built with modern technologies, optimized performance, responsive layouts, and production-ready components that save development time.",
  },
  {
    question: "Does Wrappixel offer a money-back guarantee?",
    answer:
      "Yes. Please refer to Wrappixel's refund policy for complete information regarding eligibility and refund terms.",
  },
];

export default function FAQPage() {
  return (
    <div className="min-h-screen dark:bg-gradient-to-br from-[#0f172a] via-[#111827] to-[#0b1120] dark:text-white bg-[#e9dfdf] text-[#333] p-4 md:p-8">
      {/* Header */}
      <div className="dark:bg-[#1f2937] dark:text-white bg-[#e9dfdf] text-[#333] rounded-2xl shadow-lg p-6 flex flex-col md:flex-row justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">FAQ</h1>

          <ol className="flex items-center gap-3 mt-2 text-gray-400 text-sm">
            <li>
              <Link href="/" className="hover:text-blue-400 transition">
                Home
              </Link>
            </li>
            <li>/</li>
            <li>FAQ</li>
          </ol>
        </div>
      </div>

      {/* Title */}
      <div className="max-w-4xl mx-auto mt-14 text-center">
        <h2 className="text-4xl md:text-5xl font-bold">
          Frequently Asked Questions
        </h2>

        <p className="text-gray-400 mt-4 text-lg">
          Everything you need to know about our admin dashboard templates.
        </p>
      </div>

      {/* FAQ */}
      <div className="max-w-4xl mx-auto mt-12 space-y-5">
        {faqData.map((item, index) => (
          <FAQItem
            key={index}
            question={item.question}
            answer={item.answer}
          />
        ))}
      </div>
    </div>
  );
}

function FAQItem({ question, answer }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-xl border border-gray-800 dark:bg-[#1f2937] dark:text-white bg-[#e9dfdf] text-[#333] overflow-hidden shadow-lg transition duration-300 hover:border-blue-500">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between p-6 text-left"
      >
        <h3 className="text-lg md:text-xl font-semibold">{question}</h3>

        <div className="text-blue-400">
          {open ? <FaChevronUp size={18} /> : <FaChevronDown size={18} />}
        </div>
      </button>

      <div
        className={`transition-all duration-300 ease-in-out overflow-hidden ${
          open ? "max-h-60 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <p className="px-6 pb-6 text-gray-400 leading-7">
          {answer}
        </p>
      </div>
    </div>
  );
}