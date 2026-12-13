"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function ForgetPassword() {
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState({
    email: "",
  });

  const validate = () => {
    const newErrors = {
      email: "",
    };

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email) {
      newErrors.email = "Email is required";
    } else if (!emailPattern.test(email)) {
      newErrors.email = "Please enter a valid email address";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validation = validate();

    if (validation.email) {
      setErrors(validation);
      return;
    }

    setErrors({
      email: "",
    });

    console.log("Reset password email:", email);

    // Call your API here
  };

  return (
    <div className="min-h-screen dark:bg-gradient-to-br from-[#0f172a] via-[#111827] to-[#020617] dark:text-white bg-[#e9dfdf] text-[#333] flex items-center justify-center p-4">

      <div className="w-full max-w-md rounded-3xl border border-gray-800 dark:bg-[#1f2937] dark-[text-white] bg-[#e9dfdf] text-[#333] shadow-2xl p-8">

        {/* Logo */}

        <div className="flex justify-center mb-8">
          <Image
            src="https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/logos/light-logo.svg"
            alt="Logo"
            width={180}
            height={45}
          />
        </div>

        <h1 className="text-3xl font-bold text-center dark:text-white text-[#333]">
          Forgot Password
        </h1>

        <p className="mt-4 text-center dark:text-gray-400 text-[#333] leading-7">
          Enter the email address associated with your account and we'll send
          you a link to reset your password.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-6"
        >

          <div>

            <label className="block mb-2 dark:text-gray-300 text-[#333]">
              Email Address
            </label>

            <input
              type="email"
              placeholder="example@mail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-gray-700 dark:bg-[#111827] px-4 py-3 dark:text-white bg-[#e9dfdf] text-[#333] outline-none transition focus:border-blue-500"
            />

            {errors.email && (
              <p className="mt-2 text-sm text-red-400">
                {errors.email}
              </p>
            )}

          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Send Reset Link
          </button>

          <Link
            href="/login"
            className="block w-full rounded-xl border border-gray-700 bg-[#111827] py-3 text-center font-semibold text-blue-400 transition hover:border-blue-500 hover:bg-[#182131]"
          >
            Back to Login
          </Link>

        </form>

      </div>

    </div>
  );
}