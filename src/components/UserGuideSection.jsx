import React, { useState } from "react";
import { CheckIcon } from "./Svgicon";
import bannerImg from "../assets/images/guideBanner.png";

const UserGuideSection = () => {
  const [activeSection, setActiveSection] = useState("benefits");

  const sections = [
    {
      id: "benefits",
      title: "Benefits of Hiring Developers",
      description:
        "Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
      hasCheckmarks: true,
      checkmarks: [
        "Client-centric approach",
        "Global Quality Standards",
        "Cutting-edge Infrastructure",
        "Best-in-Class Project Management",
        "Time-zone Compatibility",
        "Agile Adaptability",
      ],
    },
    {
      id: "key-factors1",
      title: "Key Factors to Consider While Hiring",
      description:
        "When hiring dedicated developers, consider project scope, technical skills, cultural fit, and cost-effectiveness. Ensure alignment with your business goals for long-term success. Lorem ipsum has been the industry's standard dummy text ever since the 1500s.",
      hasCheckmarks: false,
    },
    {
      id: "project-requirements",
      title: "Defining Your Project Requirements",
      description:
        "Clearly outline your project's objectives, timelines, budget, and technical specifications. This helps in selecting the right talent and avoiding scope creep. Lorem ipsum is simply dummy text of the printing and typesetting industry.",
      hasCheckmarks: false,
    },
    {
      id: "development-model",
      title: "Choosing The Right Development Model",
      description:
        "Evaluate models like dedicated teams, freelancers, or offshore development based on your needs. Dedicated teams offer better control and scalability. Lorem ipsum has been the industry's standard dummy text ever since the 1500s.",
      hasCheckmarks: false,
    },
    {
      id: "challenges",
      title: "Typical Challenges for Hiring Developers",
      description:
        "Common challenges include skill gaps, communication barriers, and time zone differences. Mitigate them through thorough vetting and robust project management tools. Lorem ipsum is simply dummy text of the printing and typesetting industry.",
      hasCheckmarks: false,
    },
    {
      id: "freelancers-vs-dedicated",
      title: "Hiring Freelancers vs Dedicated Developers",
      description:
        "Freelancers offer flexibility but lack continuity, while dedicated developers provide expertise and accountability. Choose based on project duration and complexity. Lorem ipsum has been the industry's standard dummy text ever since the 1500s.",
      hasCheckmarks: false,
    },
    {
      id: "communication",
      title: "Communication With Remote Developers",
      description:
        "Effective communication involves regular stand-ups, clear documentation, and collaborative tools like Slack or Jira. Build trust through transparency and feedback loops. Lorem ipsum is simply dummy text of the printing and typesetting industry.",
      hasCheckmarks: false,
    },
  ];

  const currentSection = sections.find((sec) => sec.id === activeSection);

  const getSectionClass = (id) => {
    if (id === "key-factors") return "bg-green-500 text-white shadow-md";
    if (id === activeSection) return "bg-[#2FC980] text-white shadow-md";
    return "bg-white border-b border-[#00000012]";
  };

  return (
    <section className="relative bg-white rounded-3xl py-20 px-6  mx-auto max-w-7xl">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-semibold text-gray-800 inline-block pb-2">
          User Guide to Hire Dedicated Software Developers
        </h1>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="space-y-4 lg:col-span-1 bg-[white] shadow">
          {sections.map((section) => (
            <div
              key={section.id}
              className={`p-4 py-6  cursor-pointer transition-all duration-300 hover:shadow-md ${getSectionClass(
                section.id
              )}`}
              onClick={() => setActiveSection(section.id)}
            >
              <h3
                className={`text-lg font-semibold  ${
                  section.id === activeSection || section.id === "key-factors"
                    ? "text-white"
                    : "text-gray-800"
                }`}
              >
                {section.title}
              </h3>
            </div>
          ))}
        </div>

        <div className="lg:col-span-2 space-y-6 bg-white py-6 px-10 shadow-sm">
          <div className="bg-white">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              {currentSection.title}
            </h2>
            <p className="text-gray-600 leading-relaxed">
              {currentSection.description}
            </p>
          </div>

          {currentSection.hasCheckmarks && (
            <div className="grid md:grid-cols-2 gap-4">
              <ul className="space-y-3">
                {currentSection.checkmarks.slice(0, 3).map((item, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <CheckIcon />
                    <span className="text-gray-700 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              <ul className="space-y-3">
                {currentSection.checkmarks.slice(3).map((item, index) => (
                  <li key={index + 3} className="flex items-center space-x-3">
                    <CheckIcon />
                    <span className="text-gray-700 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="bg-gray-100 rounded-lg overflow-hidden shadow-sm">
            <img
              src={bannerImg}
              alt="Developer working on code"
              className="w-full h-64 object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default UserGuideSection;
