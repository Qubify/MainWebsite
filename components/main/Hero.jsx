import Image from 'next/image';
import React from 'react';

const QubifyHeroSection = () => {
  return (
    <div className="bg-gray-50 min-h-screen" id="home">
      {/* Hero Section */}
      <div className="container mx-auto px-4 pt-16 mt-20">
        {/* Tag line */}
        <div className="flex justify-center mb-6">
          <div className="bg-gray-100 rounded-full px-4 py-2 inline-flex items-center">
            <svg
              className="w-4 h-4 mr-2"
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
            <span className="text-gray-700">
              Transforming Businesses Through Technology
            </span>
          </div>
        </div>

        {/* Main Heading */}
        <h1 className="text-5xl md:text-6xl font-bold text-center mb-6">
          Innovating Digital Solutions for
          <br />a Smarter Future
        </h1>

        {/* Subheading */}
        <p className="text-center text-gray-700 max-w-2xl mx-auto mb-12">
          Qubify Innovations is your trusted partner in delivering cutting-edge
          technology solutions.
        </p>

        {/* Buttons */}
        <div className="flex justify-center gap-4 mb-16">
          <button className="bg-base-green hover:bg-opacity-90 text-black font-medium py-3 px-8 rounded-full">
            Get In Touch
          </button>
          <button className="bg-base-purple hover:bg-opacity-90 text-white font-medium py-3 px-8 rounded-full">
            Request a demo
          </button>
        </div>

        {/* Dashboard Preview */}
        <div className="relative max-w-6xl mx-auto">
          {/* Stats Pill on Left */}
          <div className="absolute -left-24 top-24 bg-white rounded-2xl p-4 shadow-lg">
            <div className="flex items-center mb-1">
              <div className="w-6 h-6 rounded-full bg-base-green flex items-center justify-center mr-2">
                <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none">
                  <path
                    d="M6 10V2M6 2L2 6M6 2L10 6"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <span className="font-bold">347.23%</span>
            </div>
            <div className="text-gray-700 text-sm">Total Income</div>
            <div className="font-bold text-2xl">$234.98K</div>
            <div className="flex items-center mt-1">
              <div className="w-6 h-6 rounded-full bg-base-green flex items-center justify-center mr-2">
                <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none">
                  <path
                    d="M6 10V2M6 2L2 6M6 2L10 6"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <span className="font-bold">234.45%</span>
            </div>
          </div>

          {/* Stats Pill on Right */}
          <div className="absolute -right-28 top-36 bg-white rounded-2xl p-4 shadow-lg">
            <div className="text-gray-700 text-sm">Total Income</div>
            <div className="font-bold text-2xl">$567.34K</div>
            <div className="text-sm mt-1">Harsha Hospital</div>
          </div>

          {/* Main Dashboard Image - just a placeholder */}
          <div className=" border-dashed rounded-xl overflow-hidden">
            {/* <div className="bg-white p-4">
              <div className="flex justify-between items-center mb-4">
                <div className="font-bold text-xl">Medi-Slot</div>
                <div className="font-bold">Dashboard</div>
              </div>
              <div className="rounded-lg bg-gray-50 p-4 h-64 flex items-center justify-center">
                
                <p className="text-gray-400">Dashboard visualization content here</p>
              </div>
            </div> */}
            <Image
              src="/dashboard.png"
              width={1400}
              height={1000}
              alt="Dashboard visualization"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default QubifyHeroSection;
