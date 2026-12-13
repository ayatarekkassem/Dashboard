import React from "react";

export default function Contact() {
  return (
    <section className="min-h-screen bg-gray-100 dark:bg-slate-900 py-12 px-4">
      <div className="mx-auto max-w-4xl rounded-xl bg-white dark:bg-slate-800 shadow-lg p-8">

        <div className="text-center mb-10">
          <h4 className="text-blue-500 font-semibold uppercase tracking-wider">
            Contact Us
          </h4>

          <h2 className="text-3xl font-bold mt-2 text-gray-800 dark:text-white">
            We'd love to hear from you
          </h2>

          <p className="text-gray-500 dark:text-gray-400 mt-2">
            Fill out the form and our team will contact you shortly.
          </p>
        </div>

        <form className="space-y-6">

          {/* First Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <div>
              <label className="block mb-2 font-medium text-gray-700 dark:text-gray-300">
                First Name
              </label>

              <input
                type="text"
                placeholder="First Name"
                className="w-full rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-4 py-3 text-gray-800 dark:text-white placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 outline-none transition"
              />
            </div>

            <div>
              <label className="block mb-2 font-medium text-gray-700 dark:text-gray-300">
                Last Name
              </label>

              <input
                type="text"
                placeholder="Last Name"
                className="w-full rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-4 py-3 text-gray-800 dark:text-white placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 outline-none transition"
              />
            </div>

          </div>

          {/* Second Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <div>
              <label className="block mb-2 font-medium text-gray-700 dark:text-gray-300">
                Phone Number
              </label>

              <input
                type="text"
                placeholder="XXXXXXXXXX"
                className="w-full rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-4 py-3 text-gray-800 dark:text-white placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 outline-none transition"
              />
            </div>

            <div>
              <label className="block mb-2 font-medium text-gray-700 dark:text-gray-300">
                Email
              </label>

              <input
                type="email"
                placeholder="Email"
                className="w-full rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-4 py-3 text-gray-800 dark:text-white placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 outline-none transition"
              />
            </div>

          </div>

          {/* Select */}
          <div>
            <label className="block mb-2 font-medium text-gray-700 dark:text-gray-300">
              Enquiry Related To
            </label>

            <select
              className="w-full rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-4 py-3 text-gray-800 dark:text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500 outline-none transition"
            >
              <option>General Enquiry</option>
              <option>Customer Service</option>
              <option>Technical Support</option>
            </select>
          </div>

          {/* Message */}
          <div>
            <label className="block mb-2 font-medium text-gray-700 dark:text-gray-300">
              Message
            </label>

            <textarea
              rows={5}
              placeholder="Write your message..."
              className="w-full rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-4 py-3 text-gray-800 dark:text-white placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 outline-none transition"
            ></textarea>
          </div>

          <button
            className="rounded-lg bg-blue-600 px-8 py-3 text-white font-medium hover:bg-blue-700 transition"
          >
            Submit
          </button>

        </form>
      </div>
    </section>
  );
}