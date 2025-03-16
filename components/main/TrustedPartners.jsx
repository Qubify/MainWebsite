import React from 'react';
import { Marquee } from '../magicui/marquee';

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
    <section id="logos">
          <div className="container mx-auto px-4 md:px-8 py-12">
            <h3 className="text-center text-3xl font-semibold">
            Trusted by Over 5,500+ Industry Leaders
            </h3>
            <div className="relative mt-6">
              <Marquee className="max-w-full [--duration:40s]">
                {companies.map((logo, idx) => (
                  <img
                    key={idx}
                    width={100}
                    height={80}
                    src={logo.src}
                    className="object-contain mx-7 grayscale"
                    alt={""}
                  />
                ))}
              </Marquee>
              <div className="pointer-events-none absolute inset-y-0 left-0 h-full w-1/3 bg-gradient-to-r from-background"></div>
              <div className="pointer-events-none absolute inset-y-0 right-0 h-full w-1/3 bg-gradient-to-l from-background"></div>
            </div>
          </div>
        </section>
  );
};

export default TrustedByComponent;