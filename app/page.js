import FAQ from '@/components/main/FAQ';
import Solutions from '@/components/main/Solutions';
import WhyUs from '@/components/main/WhyUs';
import React from 'react';

export default function Home() {
  return (
    <>
      <div className="bg-base-green text-base-purple p-4 rounded-lg h-[350vh]">
        Hello World!
      </div>
      <Solutions />
      <WhyUs />
      <FAQ />
    </>
  );
}
