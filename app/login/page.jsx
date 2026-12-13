"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });

  const validate = () => {
    const newErrors = {
      email: "",
      password: "",
    };

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email) {
      newErrors.email = "Email is required";
    } else if (!emailPattern.test(email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Minimum 6 characters";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validation = validate();

    if (validation.email || validation.password) {
      setErrors(validation);
      return;
    }

    setErrors({
      email: "",
      password: "",
    });

    console.log({
      email,
      password,
    });
  };

  return (
    <div className="min-h-screen dark:bg-gradient-to-br from-[#0f172a] via-[#111827] to-[#020617] dark:text-white bg-[#e9dfdf] text-[#333]  flex items-center justify-center p-4">

      <div className="w-full max-w-md dark:bg-[#1f2937] dark:text-white bg-[#e9dfdf] text-[#333]  rounded-3xl border border-gray-800 shadow-2xl p-8">

        {/* Logo */}

        <div className="flex justify-center mb-8">
          <Image
            src="https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/logos/light-logo.svg"
            alt="Logo"
            width={180}
            height={50}
          />
        </div>

        <h2 className="dark:text-white text-[#333] text-3xl font-bold text-center">
          Welcome Back
        </h2>

        <p className="dark:text-gray-400 text-[#333] text-center mt-2 mb-8">
          Sign in to continue to your dashboard
        </p>

        {/* Social Login */}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">

          <button className="flex items-center justify-center gap-3 rounded-xl border border-gray-700 dark:bg-[#111827] py-3 dark:text-gray-300 bg-[#e9dfdf] text-[#333]  dark:hover:border-blue-500 dark:hover:text-white transition">

            <Image
              src="https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/svgs/google-icon.svg"
              alt="Google"
              width={20}
              height={20}
            />

            Google

          </button>

          <button className="flex items-center justify-center gap-3 rounded-xl border border-gray-700 bg-[#111827] py-3 text-gray-300 hover:border-blue-500 hover:text-white transition">

            <Image
              src="https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/svgs/facebook-icon.svg"
              alt="Facebook"
              width={20}
              height={20}
            />

            Facebook

          </button>

        </div>

        <div className="relative mb-8">

          <div className="border-t border-gray-700"></div>

          <span className="absolute left-1/2 -translate-x-1/2 -top-3 dark:bg-[#1f2937] px-4 dark:text-gray-400 bg-[#e9dfdf] text-[#333]  text-sm">
            OR SIGN IN WITH
          </span>

        </div>

        {/* Form */}

        <form onSubmit={handleSubmit} className="space-y-6">

          <div>

            <label className="block text-sm mb-2 dark:text-gray-300 text-[#333]">
              Email Address
            </label>

            <input
              type="email"
              placeholder="example@mail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-gray-700 dark:bg-[#111827] px-4 py-3 dark:text-white bg-[#e9dfdf] text-[#333]  outline-none transition focus:border-blue-500"
            />

            {errors.email && (
              <p className="mt-2 text-sm text-red-400">
                {errors.email}
              </p>
            )}

          </div>

          <div>

            <label className="block text-sm mb-2 dark:text-gray-300 text-[#333]">
              Password
            </label>

            <input
              type="password"
              placeholder="********"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-gray-700 dark:bg-[#111827] px-4 py-3 dark:text-white bg-[#e9dfdf] text-[#333]  outline-none transition focus:border-blue-500"
            />

            {errors.password && (
              <p className="mt-2 text-sm text-red-400">
                {errors.password}
              </p>
            )}

          </div>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

            <label className="flex items-center gap-2 dark:text-gray-400 text-white text-sm">

              <input
                type="checkbox"
                className="accent-blue-500"
              />

              Remember this device

            </label>

            <Link
              href="/forgetPassword"
              className="text-blue-400 hover:text-blue-300 text-sm"
            >
              Forgot Password?
            </Link>

          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Sign In
          </button>

        </form>

        <p className="mt-8 text-center dark:text-gray-400 text-[#333]">

          New to Modernize?

          <Link
            href="/register"
            className="ml-2 font-semibold dark:text-blue-400 text-[#333] hover:text-blue-300"
          >
            Create an account
          </Link>

        </p>

      </div>

    </div>
  );
}