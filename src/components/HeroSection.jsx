import React from "react";
import { ArrowIcon } from "./Svgicon";

const HeroSection = () => {
  return (
    <section className="bg-gradient-to-br from-cyan-50 to-pink-50 flex items-center px-6 py-20 w-full hero-container">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-5xl font-medium flex items-center gap-2">
              <span className="text-[#2FC980]">HIRE DEDICATED</span>
              <div className="max-w-[200px] w-full h-[2] border-t-2 border-[#2FC980]"></div>
            </h1>
            <h2 className="text-5xl md:text-8xl font-bold">
              <span className="text-gray-900">DEVELOPERS</span>
            </h2>
            <p className="text-[18px] text-gray-600 ">
              Top 1% Pre-vetted, In-house & Dedicated Software Programmers
            </p>
          </div>
          <p className="text-[15px] text-gray-500 leading-relaxed">
            Lorem ipsum is simply dummy text of the printing and typesetting
            industry. Lorem ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took a galley of type
            and scrambled
          </p>
          <div className="flex space-x-4">
            <button className="bg-[#FF8C91] text-white px-6 py-3 rounded-md hover:[#FF8C91] flex items-center space-x-2">
              View More
              <span>
                {" "}
                <ArrowIcon color="white" />
              </span>
            </button>
            <button className="border-2 border-[#2DC67D] px-4 py-2 rounded-md hover:bg-[#2DC67D] font-medium flex items-center space-x-2">
              Get In Touch
              <span>
                <ArrowIcon />
              </span>
            </button>
          </div>
        </div>
        <div className="  rounded-2xl  bg-[white]">
          <div className="space-y-6">
            <div className="bg-[#2DC67D0F] rounded-tr-2xl rounded-tl-2xl px-[50px] py-[30px] text-center">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Create Your Team
              </h3>
              <p className="text-gray-500 text-sm">
                Lorem ipsum is simply dummy text of the printing
              </p>
            </div>
            <form className="space-y-4 px-[50px] pb-[30px]">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm">Full Name</label>
                  <input
                    type="text"
                    placeholder="Enter Your Name"
                    className="w-full p-3 border mt-1  text-sm border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
                <div>
                  <label className="text-sm">Email Address</label>
                  <input
                    type="email"
                    placeholder="Enter Your Email"
                    className="w-full p-3  border mt-1  text-sm  border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm">Phone No</label>
                  <input
                    type="tel"
                    placeholder="Enter Your Number"
                    className="w-full p-3 mt-1  border  text-sm border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
                <div>
                  <label className="text-sm">Country</label>
                  <input
                    type="text"
                    placeholder="Enter Your Country"
                    className="w-full p-3 mt-1 border  text-sm border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
              </div>
              <div>
                <label className=" text-sm">Project Brief</label>
                <textarea
                  placeholder="Enter Your Project Brief"
                  rows={3}
                  className="w-full p-3 mt-1 border  text-sm border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-[#FF8C91] text-white py-3 rounded-md font-medium flex items-center justify-center p-4"
              >
                Hire Software Developer
                <span className="ml-2">
                  {" "}
                  <ArrowIcon color="white" />
                </span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
