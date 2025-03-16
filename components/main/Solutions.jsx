'use client';
import React from 'react';
import Link from 'next/link';
import SolutionCard from '../sub/SolutionCard';
import { solutionsData } from '@/constants/solutions';

const Solutions = () => {
  return (
    <div className="container mx-auto px-8 py-16 font-manrope" id="solutions">
      {/* Header Section */}
      <div className="text-center mb-12">
        <span className="bg-base-green text-black px-4 py-1 rounded-full text-sm font-medium inline-block mb-4">
          Our Expertise
        </span>
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          Comprehensive Technology Solutions
        </h1>
        <p className="max-w-2xl mx-auto text-gray-600">
          We deliver end-to-end services designed to transform your business
          operations and drive growth through innovative technology.
        </p>
      </div>

      {/* Solutions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        {solutionsData.slice(0, 5).map((solution, index) => (
          <SolutionCard
            key={index}
            icon={solution.icon}
            title={solution.title}
            description={solution.description}
            link={solution.link}
          />
        ))}

        {/* Custom Solution CTA Card */}
        <div className="bg-custom-gradient text-white p-8 rounded-xl">
          <h3 className="text-2xl font-semibold mb-4">
            Need a Custom Solution?
          </h3>
          <p className="mb-6">
            We specialize in creating tailored solutions for unique business
            challenges. Let's discuss your specific requirements.
          </p>
          <Link
            href="/contact"
            className="bg-base-green text-black font-medium px-6 py-2 rounded-full hover:bg-opacity-90 transition-colors inline-block"
          >
            Get in Touch
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Solutions;
