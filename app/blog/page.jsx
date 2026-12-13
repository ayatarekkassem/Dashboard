// "use client";
// import React from "react";
// // import {Image} from "next/image";

// export default function Blog (){
//     return(
//         <div>
//            <h4 className="text-center text-[#5d87ff] font-700 text-[1rem] mb-[0.25rem]">BLOG</h4>
//             <p className="text-center text-[#7c8fac] text-[28px]">Our most recent articles</p>
//             <div className="md:flex p-[25px] gap-[20px] mb-[35px]">
//                 <div>
//                 <image src="https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/blog/blog-img6.jpg" alt="" width={20} height={20} className="w-[100%] height-[100%] "/>
//                 </div>
//                 <div className="flex flex-col justify-center">
//                 <h6 className="text-[.75rem]">Web Development</h6>
//                 <h4 className="text-[2rem] font-[700] my-[15px]">Building responsive websites: tips and tricks for modern developers</h4>
//                 <p className="text-[#7f8fb1]">Learn the best practices for creating responsive websites that look great on any device, from mobile phones to desktops.</p>
//                 </div>
// 	        </div>
//             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3  gap-[20px] my-[30px]">
//                 <div className="gap-[20px] w-[100%]">
//                     <div className="mt-10 h-max  p-[20px] rounded-[20px] text-[#8c8fbe]  border border-color-[#8c8fbe] mb-[15px]">
//                         <image src="https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/blog/blog-img1.jpg" alt="" width={20} height={20} className="w-[100%] rounded-[20px] mb-[10px]"/>
//                         <h6>Web Development</h6>
//                         <h4  className="text-[1.375rem] font-700">The future of web: what's next in 2024?</h4>
//                         <p className="text-[#8c8fbe] text-[1rem]">Explore the latest trends and technologies that are shaping the future</p>
//                     </div>
//                     <div className="mt-10 h-max  p-[20px] rounded-[20px] text-[#8c8fbe]  border border-color-[#8c8fbe] mb-[15px]">
//                         <image src="https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/blog/blog-img7.jpg" alt="" width={20} height={20}  className="w-[100%] rounded-[20px] mb-[10px]"/>
//                         <h6>Web Development</h6>
//                         <h4  className="text-[1.375rem] font-700">Top 5 javascript frameworks to learn this year</h4>
//                         <p className="text-[#8c8fbe]  text-[1rem]">With so many options available, find out which javascript frameworks are worth</p>
//                     </div>
//                 </div>

//                 <div className=" gap-[20px]  w-[100%]">
//                     <div className="mt-10 h-max  p-[20px] rounded-[20px] text-[#8c8fbe]  border border-color-[#8c8fbe] mb-[15px]">
//                         <image src="https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/blog/blog-img5.jpg" alt="" width={20} height={20} className="w-[100%] rounded-[20px] mb-[10px]" />
//                         <h6>Web Development</h6>
//                         <h4 className="text-[1.375rem] font-700">Designing for user experience: the essential ux principles</h4>
//                         <p className="text-[#8c8fbe]  text-[1rem]">User experience is at the heart of successful web design. Explore </p>
//                     </div>  
//                     <div className="mt-10 h-max  p-[20px] rounded-[20px] text-[#8c8fbe]  border border-color-[#8c8fbe] mb-[15px]">
//                         <image src="https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/blog/blog-img8.jpg" alt="" width={20} height={20}  className="w-[100%] rounded-[20px] mb-[10px]"/>
//                         <h6>Web Development</h6>
//                         <h4 className="text-[1.375rem] font-700">Top 5 javascript frameworks to learn this year</h4>
//                         <p className="text-[#8c8fbe]  text-[1rem]">With so many options available, find out which javascript frameworks are worth</p>
//                     </div>  
//                 </div>

//                    <div className="gap-[20px]  w-[100%]">
//                     <div className="mt-10 h-max p-[20px] rounded-[20px] text-[#8c8fbe]  border border-color-[#8c8fbe] mb-[15px]">
//                         <image src="https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/blog/blog-img6.jpg" alt="" width={20} height={20}  className="w-[100%] rounded-[20px] mb-[10px]"/>
//                         <h6>Web Development</h6>
//                         <h4  className="text-[1.375rem] font-700">Understanding web accessibility: for beginners</h4>
//                         <p className="text-[#8c8fbe]  text-[1rem]">Accessibility is more important than ever. Discover the key principles</p>
//                     </div>  
//                     <div className="mt-10 h-max p-[20px] rounded-[20px] text-[#8c8fbe]  border border-color-[#8c8fbe] mb-[15px]">
//                         <image src="https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/blog/blog-img9.jpg" alt="" width={20} height={20}  className="w-[100%] rounded-[20px] mb-[10px]"/>
//                         <h6>Web Development</h6>
//                         <h4  className="text-[1.375rem] font-700">Getting started with headless cms: the pros and cons</h4>
//                         <p className="text-[#8c8fbe]  text-[1rem]">Headless CMS is gaining popularity, but is it right for your project? Understand</p>
//                     </div>  
//                 </div>

//             </div>
//         </div>
//     )
// }

"use client";

import React from "react";

const blogs = [
  {
    image:
      "https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/blog/blog-img1.jpg",
    category: "Web Development",
    title: "The Future of Web: What's Next in 2024?",
    description:
      "Explore the latest trends and technologies that are shaping the future of web development.",
  },
  {
    image:
      "https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/blog/blog-img7.jpg",
    category: "JavaScript",
    title: "Top 5 JavaScript Frameworks to Learn",
    description:
      "Find out which JavaScript frameworks are worth learning this year.",
  },
  {
    image:
      "https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/blog/blog-img5.jpg",
    category: "UI / UX",
    title: "Designing for Better User Experience",
    description:
      "User experience is at the heart of successful web design. Learn the essentials.",
  },
  {
    image:
      "https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/blog/blog-img8.jpg",
    category: "React",
    title: "React Performance Optimization",
    description:
      "Discover techniques that make your React applications faster and smoother.",
  },
  {
    image:
      "https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/blog/blog-img6.jpg",
    category: "Accessibility",
    title: "Understanding Web Accessibility",
    description:
      "Accessibility is more important than ever. Learn the basic principles.",
  },
  {
    image:
      "https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/blog/blog-img9.jpg",
    category: "Headless CMS",
    title: "Getting Started with Headless CMS",
    description:
      "Understand the advantages and disadvantages before choosing a CMS.",
  },
];

export default function Blog() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-10 bg-gray-100 dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-14">
          <h5 className="text-blue-600 dark:text-blue-400 uppercase font-semibold tracking-widest">
            BLOG
          </h5>

          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white">
            Our Most Recent Articles
          </h2>
        </div>

        {/* Featured Blog */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16 rounded-3xl overflow-hidden bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-lg">
          {/* Image */}
          <div className="overflow-hidden">
            <img
              src="https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/blog/blog-img6.jpg"
              alt="Featured Blog"
              className="w-full h-full min-h-[300px] object-cover hover:scale-105 transition duration-500"
            />
          </div>

          {/* Content */}
          <div className="flex flex-col justify-center p-8">
            <span className="text-blue-600 dark:text-blue-400 font-semibold text-sm uppercase">
              Web Development
            </span>

            <h2 className="text-2xl md:text-4xl font-bold text-gray-900 dark:text-white mt-4 leading-tight">
              Building Responsive Websites: Tips & Tricks for Modern Developers
            </h2>

            <p className="mt-5 text-gray-600 dark:text-gray-400 leading-7">
              Learn the best practices for creating responsive websites that
              look great on every device, from smartphones to desktops.
            </p>

            <button className="mt-8 w-fit bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl transition">
              Read More
            </button>
          </div>
        </div>

        {/* Blog Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
          {blogs.map((blog, index) => (
            <div
              key={index}
              className="rounded-3xl overflow-hidden bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-lg hover:shadow-2xl hover:-translate-y-2 dark:hover:border-blue-500 transition-all duration-300"
            >
              {/* Image */}
              <div className="overflow-hidden">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-60 object-cover hover:scale-110 transition duration-500"
                />
              </div>

              {/* Card Content */}
              <div className="p-6">
                <span className="text-blue-600 dark:text-blue-400 text-sm font-semibold uppercase">
                  {blog.category}
                </span>

                <h3 className="mt-3 text-xl font-bold text-gray-900 dark:text-white">
                  {blog.title}
                </h3>

                <p className="mt-4 text-gray-600 dark:text-gray-400 leading-7">
                  {blog.description}
                </p>

                <button className="mt-6 text-blue-600 dark:text-blue-400 font-semibold hover:underline">
                  Read Article →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}