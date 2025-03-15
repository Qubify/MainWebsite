// components/SolutionCard.jsx
import React from 'react';
import Link from 'next/link';
import { FaAngleRight } from 'react-icons/fa';

const SolutionCard = ({ icon, title, description, link = '#' }) => {
  return (
    <div className="bg-white p-8 rounded-xl shadow-custom-light">
      <div className="bg-gray-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
        <div className="text-base-purple text-2xl">{icon}</div>
      </div>
      <h3 className="text-xl font-semibold mb-3">{title}</h3>
      <p className="text-gray-600 mb-4">{description}</p>
      <Link href={link} className="flex items-center text-base-purple">
        <span className="mr-2">Learn More</span>
        <FaAngleRight />
      </Link>
    </div>
  );
};

export default SolutionCard;
