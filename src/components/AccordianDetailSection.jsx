import React, { useState } from "react";
import { ArrowIcon } from "./Svgicon";
import bannerImg from "../assets/images/banner-img.png";
const AccordianDetailSection = () => {
  const [openItems, setOpenItems] = useState({});

  const toggleItem = (key) => {
    setOpenItems((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const items = [
    {
      key: "english",
      title: "English Speaking Programmers",
      content:
        "Our developers are fluent in English, ensuring seamless communication and collaboration with global teams. Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    },
    {
      key: "flexible",
      title: "Flexible Work Hours",
      content:
        "Adapt to your timezone with adjustable schedules. Our team offers overlapping hours for real-time coordination. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
    {
      key: "onboarding",
      title: "Rapid Onboarding Process",
      content:
        "Get your dedicated team up and running in under 48 hours. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    },
    {
      key: "expertise",
      title: "Expertise In Top Technologies",
      content:
        "Proficient in the latest stacks like React, Node.js, AWS, and more. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    },
    {
      key: "credentials",
      title: "Reliable Partner Credentials",
      content:
        "Trusted by Fortune 500 companies with proven track record. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    },
  ];

  return (
    <section className="relative bg-[#00003C] py-16 px-6 md:px-12 overflow-hidden">
      <h2 className="text-3xl md:text-5xl font-semibold text-white mb-8 col-span-full  max-w-7xl mx-auto">
        Why Hire Software Developers In India?
      </h2>
      <div className="relative max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-start">
        <div>
          <img src={bannerImg} />
        </div>

        {/* Right Side: Accordion */}
        <div className="space-y-4">
          <div className="space-y-2">
            {items.map((item) => (
              <div
                key={item.key}
                className=" border-b-2 border-white/20 overflow-hidden"
              >
                <button
                  onClick={() => toggleItem(item.key)}
                  className="w-full flex justify-between items-center  py-6 text-left text-white hover:bg-white/20 transition-colors"
                >
                  <span className="text-lg font-medium">{item.title}</span>
                  <ArrowIcon color="white" />
                </button>
                {openItems[item.key] && (
                  <div className="pb-4">
                    <p className="text-gray-200 leading-relaxed">
                      {item.content}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AccordianDetailSection;
