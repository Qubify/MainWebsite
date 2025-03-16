import Image from 'next/image';
import React from 'react';

const QubifyHeroSection = () => {
  return (
    <div className="bg-gray-50 h-auto" id="home">
      <div className="container mx-auto px-4 mt-28 md:mt-32">
        {/* Tag line */}
        <div className="flex justify-center mb-4">
          <div className="bg-gray-100 rounded-full px-3 py-1 inline-flex items-center">
            <svg
              className="w-3 h-3 mr-1"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M7 17L17 7M17 7H8M17 7V16"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="text-gray-700 text-sm">
              Transforming Businesses Through Technology
            </span>
          </div>
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-4">
          Innovating Digital Solutions for
          <span className="block">a Smarter Future</span>
        </h1>

        {/* Subheading */}
        <p className="text-center text-gray-700 max-w-2xl mx-auto mb-8">
          Qubify Innovations is your trusted partner in delivering cutting-edge
          technology solutions.
        </p>

        {/* Buttons */}
        <div className="flex justify-center gap-3 mb-10">
          <button className="bg-base-green hover:bg-opacity-90 text-black font-medium py-2 px-6 rounded-full text-sm md:text-base">
            Get In Touch
          </button>
          <button className="bg-base-purple hover:bg-opacity-90 text-white font-medium py-2 px-6 rounded-full text-sm md:text-base">
            Request a demo
          </button>
        </div>

        {/* Dashboard Preview */}
        <div className="relative max-w-5xl mx-auto">
          {/* Stats Pill on Left - Hidden on mobile */}
          <div className="hidden md:block absolute -left-6 lg:-left-20 top-16 bg-white rounded-2xl p-3 shadow-lg z-10">
            <div className="flex items-center mb-1">
              <div className="w-5 h-5 rounded-full bg-base-green flex items-center justify-center mr-1">
                <svg className="w-2 h-2" viewBox="0 0 12 12" fill="none">
                  <path
                    d="M6 10V2M6 2L2 6M6 2L10 6"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <span className="font-bold text-sm">347.23%</span>
            </div>
            <div className="text-gray-700 text-xs">Total Income</div>
            <div className="font-bold text-lg">$234.98K</div>
            <div className="flex items-center mt-1">
              <div className="w-5 h-5 rounded-full bg-base-green flex items-center justify-center mr-1">
                <svg className="w-2 h-2" viewBox="0 0 12 12" fill="none">
                  <path
                    d="M6 10V2M6 2L2 6M6 2L10 6"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <span className="font-bold text-sm">234.45%</span>
            </div>
          </div>

          {/* Stats Pill on Right - Hidden on mobile */}
          <div className="hidden md:block absolute -right-6 lg:-right-20 top-24 bg-white rounded-2xl p-3 shadow-lg z-10">
            <div className="text-gray-700 text-xs">Total Income</div>
            <div className="font-bold text-lg">$567.34K</div>
            <div className="text-xs mt-1">Harsha Hospital</div>
          </div>

          {/* Main Dashboard Image */}
          <div className="rounded-xl overflow-hidden shadow-lg">
            <Image
              src="/dashboard.png"
              width={1400}
              height={1000}
              alt="Dashboard visualization"
              className="w-full h-auto"
              priority
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default QubifyHeroSection;