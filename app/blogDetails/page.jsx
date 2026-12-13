"use client";

import React from "react";

export default function BlogDetails() {
  return (
    <section className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300 py-12 sm:py-16 lg:py-20">
      <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-10 lg:mb-14">
          <span className="inline-block text-sm font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
            Web Development
          </span>

          <h1 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-gray-900 dark:text-white">
            Building Responsive Websites:
            <br className="hidden sm:block" />
            Tips & Tricks for Modern Developers
          </h1>
        </div>

        {/* Banner Image */}
        <div className="overflow-hidden rounded-3xl shadow-lg mb-10">
          <img
            src="https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/frontend-pages/blog-detail-banner.jpg"
            alt="Blog Banner"
            className="w-full h-64 sm:h-80 md:h-96 lg:h-[500px] object-cover hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Article */}
        <article className="rounded-3xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-lg p-6 sm:p-8 lg:p-10">

          {/* Section 1 */}
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Adopt a Mobile-First Approach
            </h2>

            <p className="text-gray-600 dark:text-gray-400 leading-8">
              Starting with mobile design and then scaling up is one of the
              best strategies for responsive development. By focusing first on
              small screens, developers ensure that the most important content
              is accessible to every user. Once the mobile layout works well,
              adapting it to tablets and desktop screens becomes much easier.
            </p>
          </div>

          {/* Section 2 */}
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Leverage Media Queries
            </h2>

            <p className="text-gray-600 dark:text-gray-400 leading-8 mb-6">
              Media queries allow CSS styles to change depending on screen size,
              resolution, or orientation. They make websites look beautiful on
              every device.
            </p>

            <ul className="space-y-4 text-gray-600 dark:text-gray-400 list-disc list-inside">

              <li>
                <span className="font-semibold text-blue-600 dark:text-blue-400">
                  Set Breakpoints:
                </span>{" "}
                Define breakpoints such as 640px, 768px, 1024px, and 1280px.
              </li>

              <li>
                <span className="font-semibold text-blue-600 dark:text-blue-400">
                  Adjust Font Sizes:
                </span>{" "}
                Improve readability on smaller devices.
              </li>

              <li>
                <span className="font-semibold text-blue-600 dark:text-blue-400">
                  Modify Layout:
                </span>{" "}
                Rearrange or hide components to keep the interface clean.
              </li>

              <li>
                <span className="font-semibold text-blue-600 dark:text-blue-400">
                  Responsive Images:
                </span>{" "}
                Serve optimized image sizes for better performance.
              </li>

              <li>
                <span className="font-semibold text-blue-600 dark:text-blue-400">
                  Test Across Devices:
                </span>{" "}
                Check your design on phones, tablets, laptops, and desktops.
              </li>

            </ul>
          </div>

          {/* Section 3 */}
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Optimize Images for Different Devices
            </h2>

            <p className="text-gray-600 dark:text-gray-400 leading-8 mb-5">
              Images greatly affect page speed. Use responsive images, modern
              formats like WebP, and image compression tools such as TinyPNG or
              ImageOptim to reduce loading time while maintaining quality.
            </p>

            <p className="text-gray-600 dark:text-gray-400 leading-8">
              Responsive design is also about accessibility. Use semantic HTML,
              provide descriptive alt text for images, ensure sufficient color
              contrast, and support keyboard navigation. Following accessibility
              guidelines helps create websites that everyone can use.
            </p>
          </div>

          {/* Quote */}
          <div className="rounded-2xl border-l-4 border-blue-600 bg-blue-50 dark:bg-gray-900 dark:border-blue-500 p-6 my-10">
            <p className="text-lg italic text-gray-700 dark:text-gray-300">
              "Responsive design isn't just about making websites fit different
              screen sizes—it's about creating a great experience for every
              user."
            </p>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-3 mt-10">
            {[
              "Responsive Design",
              "Web Development",
              "CSS",
              "Tailwind CSS",
              "JavaScript",
              "Next.js",
            ].map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-gray-100 dark:bg-gray-700 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-blue-600 hover:text-white transition"
              >
                {tag}
              </span>
            ))}
          </div>

        </article>
      </div>
    </section>
  );
}