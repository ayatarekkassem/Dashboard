"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Register() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    passwordConfirm: "",
    acceptTerms: false,
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};

    if (!form.fullName.trim()) {
      errs.fullName = "Full name is required";
    }

    if (!form.email) {
      errs.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errs.email = "Invalid email";
    }

    if (!form.password) {
      errs.password = "Password is required";
    } else if (form.password.length < 6) {
      errs.password = "Minimum 6 characters";
    }

    if (!form.passwordConfirm) {
      errs.passwordConfirm = "Confirm your password";
    } else if (form.password !== form.passwordConfirm) {
      errs.passwordConfirm = "Passwords don't match";
    }

    if (!form.acceptTerms) {
      errs.acceptTerms = "Please accept terms";
    }

    return errs;
  };

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validation = validate();

    if (Object.keys(validation).length) {
      setErrors(validation);
      return;
    }

    setErrors({});

    console.log(form);
  };

  return (
    <div className="min-h-screen dark:bg-gradient-to-br from-[#0f172a] via-[#111827] to-[#020617]  bg-[#e9dfdf] text-[#333]  flex items-center justify-center p-4">

      <div className="w-full max-w-lg rounded-3xl dark:bg-[#1f2937]  bg-[#e9dfdf] text-[#333]  border border-gray-800 shadow-2xl p-8">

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
          Create Account
        </h1>

        <p className="text-center dark:text-gray-400 text-[#333] mt-2 mb-8">
          Join Modernize Dashboard
        </p>

        {/* Social */}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">

          <button className="flex items-center justify-center gap-3 rounded-xl border border-gray-700 bg-[#111827] py-3 hover:border-blue-500 transition">
            <Image
              src="https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/svgs/google-icon.svg"
              alt="Google"
              width={20}
              height={20}
            />
            Google
          </button>

          <button className="flex items-center justify-center gap-3 rounded-xl border border-gray-700 bg-[#111827] py-3 hover:border-blue-500 transition">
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

          <span className="absolute left-1/2 -translate-x-1/2 -top-3 bg-[#1f2937] px-4 text-sm text-gray-400">
            OR REGISTER WITH EMAIL
          </span>

        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Full Name */}

          <div>

            <label className="dark:text-gray-300 text-[#333] mb-2 block">
              Full Name
            </label>

            <input
              type="text"
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              placeholder="John Doe"
              className="w-full rounded-xl dark:bg-[#111827] border border-gray-700 px-4 py-3 dark:text-white bg-[#e9dfdf] text-[#333]  focus:border-blue-500 outline-none"
            />

            {errors.fullName && (
              <p className="text-red-400 text-sm mt-2">
                {errors.fullName}
              </p>
            )}

          </div>

          {/* Email */}

          <div>

            <label className="dark:text-gray-300 text-[#333] mb-2 block">
              Email
            </label>

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="example@mail.com"
              className="w-full rounded-xl dark:bg-[#111827] border border-gray-700 px-4 py-3 dark:text-white bg-[#e9dfdf] text-[#333] focus:border-blue-500 outline-none"
            />

            {errors.email && (
              <p className="text-red-400 text-sm mt-2">
                {errors.email}
              </p>
            )}

          </div>

          {/* Password */}

          <div>

            <label className="dark:text-gray-300 text-[#333] mb-2 block">
              Password
            </label>

            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="********"
              className="w-full rounded-xl dark:bg-[#111827] border border-gray-700 px-4 py-3 dark:text-white bg-[#e9dfdf] text-[#333] focus:border-blue-500 outline-none"
            />

            {errors.password && (
              <p className="text-red-400 text-sm mt-2">
                {errors.password}
              </p>
            )}

          </div>

          {/* Confirm Password */}

          <div>

            <label className="dark:text-gray-300 text-[#333] mb-2 block">
              Confirm Password
            </label>

            <input
              type="password"
              name="passwordConfirm"
              value={form.passwordConfirm}
              onChange={handleChange}
              placeholder="********"
              className="w-full rounded-xl dark:bg-[#111827] border border-gray-700 px-4 py-3 dark:text-white bg-[#e9dfdf] text-[#333] focus:border-blue-500 outline-none"
            />

            {errors.passwordConfirm && (
              <p className="text-red-400 text-sm mt-2">
                {errors.passwordConfirm}
              </p>
            )}

          </div>

          {/* Checkbox */}

          <div>

            <label className="flex items-center gap-3 dark:text-gray-300 text-[#333]">

              <input
                type="checkbox"
                name="acceptTerms"
                checked={form.acceptTerms}
                onChange={handleChange}
                className="accent-blue-500"
              />

              I accept Terms & Conditions

            </label>

            {errors.acceptTerms && (
              <p className="text-red-400 text-sm mt-2">
                {errors.acceptTerms}
              </p>
            )}

          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-blue-600 py-3 font-semibold hover:bg-blue-700 transition"
          >
            Create Account
          </button>

        </form>

        <p className="text-center text-gray-400 mt-8">
          Already have an account?

          <Link
            href="/login"
            className="ml-2 text-blue-400 font-semibold hover:text-blue-300"
          >
            Sign In
          </Link>

        </p>

      </div>

    </div>
  );
}