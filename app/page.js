import AboutUs from '@/components/main/AboutUs';
import ContactUs from '@/components/main/ContactUs';
import FAQ from '@/components/main/FAQ';
import Solutions from '@/components/main/Solutions';
import Testimonials from '@/components/main/Testimonials';
import WhyUs from '@/components/main/WhyUs';
import React from 'react';

export default function Home() {
  return (
    <div className="flex flex-col w-full h-full justify-center gap-16">
      <div className="bg-base-green text-base-purple p-4 rounded-lg h-[250vh]">
        Hello World!
      </div>
      <AboutUs />
      <Solutions />
      <WhyUs />
      <FAQ />
      <Testimonials />
      <ContactUs />
    </div>
  );
}
