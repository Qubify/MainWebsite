import React from 'react';
import Image from 'next/image';
import { FaBuilding, FaBullseye, FaLaptopCode } from 'react-icons/fa';

const AboutUs = () => {
  // Company information data
  const companyInfo = [
    {
      id: 1,
      title: 'Our Vision',
      description:
        'To empower businesses with innovative, scalable, and future-proof digital solutions.',
      icon: <FaBuilding className="text-gray-600" size={24} />,
    },
    {
      id: 2,
      title: 'Our Mission',
      description:
        'To deliver customized, reliable, and cost-effective software services that enhance business efficiency and growth.',
      icon: <FaBullseye className="text-gray-600" size={24} />,
    },
    {
      id: 3,
      title: 'Our Expertise',
      description:
        'Our team of experts specializes in Microsoft Dynamics 365, SQL Server, and Azure, ensuring businesses stay ahead in the digital landscape.',
      icon: <FaLaptopCode className="text-gray-600" size={24} />,
    },
  ];

  return (
    <div className="container mx-auto py-16 px-6 md:px-8" id="about">
      <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
        {/* Left side content */}
        <div className="w-full lg:w-1/2">
          <div className="inline-block px-4 py-1 rounded-full bg-base-green text-black font-medium text-sm mb-6">
            About Us
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-6">Who We Are!</h1>

          <p className="text-gray-600 mb-12 max-w-lg">
            Qubify Innovations Private Limited is a leading software solutions
            provider focused on delivering high-quality enterprise solutions.
          </p>

          {/* Info sections rendered in a loop */}
          <div className="space-y-8">
            {companyInfo.map((item) => (
              <div key={item.id} className="flex items-start gap-4">
                <div className="p-3 bg-gray-100 rounded-full flex items-center justify-center">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right side mobile mockup */}
        <div className="w-full lg:w-1/2 flex justify-center">
          <div className="relative w-full max-w-md">
            <Image
              src="/mobile-mockup.png"
              alt="Qubify Mobile App"
              width={500}
              height={600}
              className="object-contain"
              priority
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
