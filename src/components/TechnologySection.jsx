import React from "react";
import icon1 from "../assets/images/web-settings1.png";
import icon2 from "../assets/images/web-settings2.png";
import icon3 from "../assets/images/web-settings3.png";
import icon4 from "../assets/images/web-settings4.png";
import icon5 from "../assets/images/web-settings5.png";
import icon6 from "../assets/images/web-settings6.png";

const TechnologySection = () => {
  const technologies = [
    ".NET",
    "C++",
    "DJANGO",
    "Firebase",
    "GOLANG",
    "Symfony",
    "Laravel",
    "Node",
    "PHP",
    "Python",
    "Ruby on Rails",
    "Java",
  ];

  const cards = [
    {
      title: "Backend Development",
      icon: icon1,
      bgColor: "bg-[#F3F5FF] border-[#B0BDFF] ",
    },
    {
      title: "Frontend Development",
      icon: icon2,
      bgColor: "bg-[#FFF3E6] border-[#FFC093] ",
    },
    {
      title: "Mobile Development",
      icon: icon3,
      bgColor: "bg-[#FBEEFD] border-[#F6BCFF] ",
    },
    {
      title: "Blockchain, AI/ML",
      icon: icon4,
      bgColor: "bg-[#EFFDFF] border-[#9FF3FF] ",
    },
    {
      title: "DevOps & Low-Code",
      icon: icon6,
      bgColor: "bg-[#FBFFF1] border-[#FFDAA2] ",
    },
    {
      title: "E-commerce & CMS",
      icon: icon5,
      bgColor: "bg-[#FFBCBC42] border-[#FFBCBC] ",
    },
  ];

  const renderTechs = () => (
    <div className="flex flex-wrap gap-3 mt-4">
      {technologies.map((tech, idx) => (
        <span key={idx} className="text-sm font-medium ">
          {tech} <span className="text-sm font-medium text-[#00000030]">|</span>
        </span>
      ))}
    </div>
  );
  return (
    <section className="relative bg-white pb-16 px-6 md:px-12 overflow-hidden">
      {/* Border decoration */}
      <div className="absolute  rounded-3xl -mx-6 md:-mx-12"></div>
      <div className="relative max-w-7xl mx-auto">
        <div className="flex items-start space-x-4 mb-8 justify-center">
          <div className="text-center ">
            <h2 className="text-3xl md:text-5xl font-semibold text-gray-800">
              Our Diverse Technology Competency
            </h2>
            <p className="text-gray-600 mt-2 leading-relaxed max-w-3xl m-auto">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the indusstry's standard dummy text
              ever since
            </p>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card, index) => (
            <div
              key={index}
              className={`bg-[#F3F5FF] p-6 border-b-2 shadow-sm ${card.bgColor}`}
            >
              <div className="">
                <img src={card.icon} alt={card.title} className="mb-3" />
                <h3 className="text-lg font-semibold text-gray-800 mb-4">
                  {card.title}
                </h3>
                {renderTechs()}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechnologySection;
