import React from "react";
import image1 from "../assets/images/client.png";
const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Krish Bryonson",
      role: "Director",
      image: image1,
      rating: 5,
    },
    {
      name: "Krish Bryonson",
      role: "Director",
      image: image1,
      rating: 5,
    },
    {
      name: "Krish Bryonson",
      role: "Director",
      image: image1,
      rating: 5,
    },
    {
      name: "Krish Bryonson",
      role: "Director",
      image: image1,
      rating: 5,
    },
  ];

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <svg
        key={i}
        className="w-4 h-4 text-[#2FC980] fill-current"
        viewBox="0 0 24 24"
      >
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ));
  };

  return (
    <section className="relative bg-[white] py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-800 mb-4">
            What Our Clients Have To Say About Us
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Take A Look At Our Simple And Straightforward Process To Hire
            Software
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6  py-16 px-6 mx-auto">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="relative  overflow-hidden group">
              <div className="relative">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute bottom-0 inset-0 bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                  <div className="bg-[#2FC980] absolute bottom-[25px] bg-opacity-80 hover:bg-opacity-100 rounded-full p-3 transition-all duration-300">
                    <svg
                      className="w-6 h-6 text-[white]"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="py-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-1">
                  {testimonial.name}
                </h3>
                <p className="text-sm text-gray-600 mb-3">{testimonial.role}</p>
                <div className="flex  space-x-1">
                  {renderStars(testimonial.rating)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
