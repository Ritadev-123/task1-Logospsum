import React from "react";
import icon1 from "../assets/images/user-icon.png";
import icon2 from "../assets/images/code-icon.png";
import icon3 from "../assets/images/team-icon.png";
import icon4 from "../assets/images/scale.png";
import { RightArrow } from "./Svgicon";

const HiringProcessSection = () => {
  const steps = [
    {
      number: 1,
      title: "INQUIRY",
      icon: icon1,
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    },
    {
      number: 2,
      title: "SELECT DEVELOPERS",
      icon: icon2,
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    },
    {
      number: 3,
      title: "TEAM INTEGRATION",
      icon: icon3,
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    },
    {
      number: 4,
      title: "TEAM SCALING",
      icon: icon4,
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
    },
  ];

  return (
    <section className="relativepy-16 px-6 md:px-12 overflow-hidden hiring-container py-20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-semibold text-gray-800 mb-4">
            Our Hiring Process
          </h2>
          <p className="text-lg text-gray-600 mx-auto">
            Take a look at our simple and straightforward process to hire
            software developers from ValueCoders.
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between space-y-8 md:space-y-0 md:space-x-8 relative">
          {steps.map((step, index) => (
            <div className="flex items-center relative">
              <div
                key={index}
                className="flex flex-col items-center text-center flex-1"
              >
                <div className="relative mb-4">
                  <div className="w-36 h-36 bg-white border-4 border-emerald-400 rounded-full flex items-center justify-center shadow-lg">
                    <img src={step.icon} />
                  </div>
                  <div className="absolute top-0 right-1 bg-[#FF8C91] text-white text-sm font-bold w-10 h-10 rounded-full flex items-center justify-center border-2 border-white shadow-md">
                    {step.number}
                  </div>
                </div>

                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  {step.title}
                </h3>

                <p className="text-sm text-gray-600 max-w-xs">
                  {step.description}
                </p>
              </div>
              {index > 0 && (
                <div div className="absolute top-[20%] -left-6 hidden md:block">
                  <RightArrow />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HiringProcessSection;
