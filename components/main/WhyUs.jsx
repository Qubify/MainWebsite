// app/why-us/page.jsx
'use client';
import React from 'react';
import AdvantageCard from '../sub/AdvantageCard';
import { advantages } from '@/constants/advantages';

const WhyUs = () => {
  return (
    <div className="container mx-auto px-8 py-16" id="why-us">
      {/* Header Section */}
      <div className="text-center mb-12">
        <span className="bg-base-green text-black px-4 py-1 rounded-full text-sm font-medium inline-block mb-4">
          Why Choose Us
        </span>
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          The Qubify Advantage
        </h1>
        <p className="max-w-2xl mx-auto text-gray-600">
          We combine technical expertise with business acumen to deliver
          solutions that drive real results.
        </p>
      </div>

      {/* Advantages Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {advantages.map((advantage, index) => (
          <AdvantageCard
            key={index}
            icon={advantage.icon}
            title={advantage.title}
            description={advantage.description}
          />
        ))}
      </div>
    </div>
  );
};

export default WhyUs;
