import React from 'react';
import Image from 'next/image';

const TrustedByComponent = () => {
  const companies = [
    { name: 'Google', id: 'google',src : "/google.png" },
    { name: 'Siemens', id: 'siemens',src : "/siemens.svg" },
    { name: 'Microsoft', id: 'microsoft',src : "/microsoft.png" },
    { name: 'Slack', id: 'slack' ,src : "/slack.png"},
    { name: 'Tesla', id: 'tesla',src:"/tesla.png" },
    { name: 'Walmart', id: 'walmart',src:"/walmart.png" },
    { name: 'Adobe', id: 'adobe',src:"/adobe.png" },
    { name: 'Framer', id: 'framer' ,src: "/framer.png"},
    { name: 'OpenAI', id: 'openai' ,src:"/openai.png"}
  ];

  return (
    <div className="w-full py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-center text-3xl font-bold text-gray-800 mb-12">
          Trusted by Over 5,500+ Industry Leaders
        </h2>
        
        <div className="flex flex-wrap justify-center gap-x-12">
          {/* First row of logos */}
          <div className="flex flex-wrap justify-center gap-x-16 w-full">
            {companies.slice(0, 5).map((company) => (
              <div key={company.id} className="w-32 flex items-center justify-center opacity-50">
                <Image
                  src={company.src} 
                  alt={`${company.name} logo`} 
                  className="grayscale"
                  width={180} height={60}
                />
              </div>
            ))}
          </div>
          
          {/* Second row of logos */}
          <div className="flex flex-wrap justify-center gap-x-16 w-full">
            {companies.slice(5).map((company) => (
              <div key={company.id} className="w-32 flex items-center justify-center opacity-50">
                 <Image
                  src={company.src} 
                  alt={`${company.name} logo`} 
                  className="grayscale"
                  width={180} height={60}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrustedByComponent;