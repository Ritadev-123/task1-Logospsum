import React from "react";
import quality from "../assets/images/quality-img.png";
import vetting from "../assets/images/vetting-img.png";
const WhyHireSection = () => {
  return (
    <section className="bg-white py-16 px-6 md:px-12 quality-container">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-semibold text-gray-800 mb-4">
            Why Hire Developers From Our Name{" "}
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since
          </p>
        </div>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="relative bg-gradient-to-br rounded-2xl overflow-hidden">
              <img src={quality} height="auto" width="auto" />
            </div>
          </div>
          <div className="space-y-8">
            <div className="rounded-2xl">
              <h3 className="text-3xl font-semibold text-gray-800 mb-6 flex items-center">
                High Quality/Cost Ratio
              </h3>
              <ul className="space-y-6">
                <li className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-6 h-6 bg-[#2FC980] rounded-full flex items-center justify-center mt-0.5">
                    <span className="text-white text-xs font-bold">✓</span>
                  </div>
                  <div>
                    <p className="font-medium  text-lg">
                      Hire Silicon Valley Caliber At Half The Cost
                    </p>
                    <p className="text-gray-600 leading-relaxed">
                      Hire the top 1% of 1.5 million+ developers from 150+
                      countries who have applied to Turing.
                    </p>
                  </div>
                </li>
                <li className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-6 h-6 bg-[#FF8C91] rounded-full flex items-center justify-center mt-0.5">
                    <span className="text-white text-xs font-bold">✓</span>
                  </div>
                  <div>
                    <p className="font-medium  text-lg">
                      100+ Skills Available
                    </p>
                    <p className="text-gray-600 leading-relaxed">
                      Hire The Top 1% Of 15 Million+ Developers From 150+
                      Countries Who Have Applied To Logospsum.
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-6">
              <h3 className="text-3xl font-semibold text-gray-800">
                Rigorous Vetting
              </h3>
              <ul className="space-y-6">
                <li className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-6 h-6 bg-[#2FC980] rounded-full flex items-center justify-center mt-0.5">
                    <span className="text-white text-xs font-bold">✓</span>
                  </div>
                  <div>
                    <p className="font-medium text-lg">
                      5+ Hours Of Tests And Interviews
                    </p>
                    <p className="text-gray-600 leading-relaxed">
                      Hire the top 1% of 1.5 million+ developers from 150+
                      countries who have applied to Turing.
                    </p>
                  </div>
                </li>
                <li className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-6 h-6 bg-[#FF8C91] rounded-full flex items-center justify-center mt-0.5">
                    <span className="text-white text-xs font-bold">✓</span>
                  </div>
                  <div>
                    <p className="font-medium text-lg">Seniority Tests</p>
                    <p className="text-gray-600 leading-relaxed">
                      Hire the top 1% of 1.5 million+ developers from 150+
                      countries who have applied to Turing.
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
          <div className="space-y-8">
            <img src={vetting} alt="vetting" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyHireSection;
