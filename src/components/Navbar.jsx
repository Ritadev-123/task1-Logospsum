import { ArrowIcon } from "./Svgicon";

export const Navbar = () => {
  return (
    <nav className="bg-white shadow-md px-6 py-4">
      <div className=" flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-[#2FC980] rounded-full flex items-center justify-center">
            <svg
              className="w-4 h-4 text-white"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" />
            </svg>
          </div>
          <span className="text-xl font-bold text-gray-800">Logospsum</span>
        </div>
        <div className="flex gap-5">
          <div className="hidden md:flex items-center space-x-6">
            <a
              href="#"
              className="text-gray-600 hover:text-green-500 flex items-center space-x-1"
            >
              Software Team <span>▼</span>
            </a>
            <a href="#" className="text-gray-600 hover:text-green-500">
              Services
            </a>
            <a href="#" className="text-gray-600 hover:text-green-500">
              Technologies
            </a>
            <a href="#" className="text-gray-600 hover:text-green-500">
              Resources
            </a>
            <a href="#" className="text-gray-600 hover:text-green-500">
              Company
            </a>
          </div>
          <button className="border-2 border-[#2DC67D] px-4 py-2 rounded-md hover:bg-[#2DC67D] font-medium flex items-center space-x-2">
            Get In Touch
            <span>
              <ArrowIcon />
            </span>
          </button>
        </div>
      </div>
    </nav>
  );
};
