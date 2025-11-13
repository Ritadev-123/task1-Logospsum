import React from "react";
import {
  Facebook,
  Linkedin,
  Location,
  Massage,
  Phone,
  Twitter,
  Youtube,
} from "./Svgicon";

const Footer = () => {
  return (
    <footer className="relative bg-black text-white  w-full">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-[#2FC980] rounded-full flex items-center justify-center">
              <svg
                className="w-5 h-5 text-white"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" />
              </svg>
            </div>
            <span className="text-xl font-bold ">Logospsum</span>
          </div>
          <p className="text-sm text-gray-300 leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
          <div className="flex space-x-3">
            <div className="w-8 h-8 bg-[white] rounded-full flex items-center justify-center hover:bg-[white] transition-colors">
              <Facebook />
            </div>
            <div className="w-8 h-8  bg-[white] rounded-full flex items-center justify-center hover:bg-[white] transition-colors">
              <Twitter />
            </div>
            <div className="w-8 h-8  bg-[white] rounded-full flex items-center justify-center hover:bg-[white] transition-colors">
              <Linkedin />
            </div>
            <div className="w-8 h-8 bg-[white] rounded-full flex items-center justify-center hover:bg-[#2FC980] transition-colors">
              <Youtube />
            </div>
          </div>
        </div>
        <div>
          <h4 className="text-lg font-semibold mb-4 ">Quick Links</h4>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>
              <a href="#" className="hover:text-[#2FC980] transition-colors">
                Software Team
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#2FC980] transition-colors">
                Technologies
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#2FC980] transition-colors">
                Resources
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#2FC980] transition-colors">
                Company
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#2FC980] transition-colors">
                Contact us
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#2FC980] transition-colors">
                FAQ
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-lg font-semibold mb-4">Services</h4>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>
              <a href="#" className="hover:text-[#2FC980] transition-colors">
                Dedicated Development
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#2FC980] transition-colors">
                Staff Augmentation Services
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#2FC980] transition-colors">
                Software Development
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#2FC980] transition-colors">
                Development Center
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-lg font-semibold mb-4 ">Contact Us</h4>
          <div className="space-y-3 text-sm text-gray-300">
            <div className="flex items-center space-x-2">
              <Location />
              <span>Envato, Level 13, 2 Elizabeth St, Victoria 3000 India</span>
            </div>
            <div className="flex items-center space-x-2">
              <Phone />
              <span>+91 896 944 1176</span>
            </div>
            <div className="flex items-center space-x-2">
              <Massage />
              <span>ezoga@gmail.com</span>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#2FC980] py-4">
        <div className="max-w-7xl mx-auto px-6 text-center text-sm text-white">
          Logospsum 2023. All rights reserved
        </div>
      </div>
    </footer>
  );
};

export default Footer;
