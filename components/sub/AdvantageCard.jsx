import React from 'react';

const AdvantageCard = ({ icon, title, description }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-custom-light">
      <div className="bg-gray-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
        <div className="text-base-purple text-2xl">{icon}</div>
      </div>
      <h3 className="text-xl font-semibold mb-3">{title}</h3>
      <p className="text-gray-600 text-sm">{description}</p>
    </div>
  );
};

export default AdvantageCard;
