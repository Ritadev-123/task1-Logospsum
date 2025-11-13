import React from "react";
import img from "../assets/images/trustvalue-img.png";
const TrustSection = () => {
  const benefits = [
    "Client-centric approach",
    "Best-in-Class Project Management",
    "Global Quality Standards",
    "Time-zone Compatibility",
    "Cutting-Edge Infrastructure",
    "Agile Adaptability",
  ];

  return (
    <section className=" py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Side: Illustration */}
        <div className=" ">
          {/* <div className="absolute inset-0 flex items-center justify-center">
            
            <p>htyt</p>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-emerald-200 to-transparent"></div> */}
          <img
            src={img}
            alt="Trust ValueCoders"
            // className="w-full h-full object-cover"
          />
        </div>

        {/* Right Side: Content */}
        <div className="space-y-6  max-w-6xl w-full">
          <h2 className="text-3xl md:text-3xl font-semibold text-gray-800 leading-10">
            Top Companies Trust ValueCoders For Hiring Software Developers
            <br />
            {/* <span className="text-emerald-600">
              For Hiring Software Developers
            </span> */}
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took a galley of type
            and scrambled it to make a type specimen book.
          </p>
          <ul className="space-y-3 grid grid-cols-1 md:grid-cols-2 gap-6">
            {benefits.map((benefit, index) => (
              <li key={index} className="flex items-center space-x-3">
                <div className="flex-shrink-0 w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center">
                  <svg
                    className="w-3 h-3 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={4}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <span className="text-gray-700 font-medium">{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
