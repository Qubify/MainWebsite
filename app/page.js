import AboutUs from '@/components/main/AboutUs';
import ContactUs from '@/components/main/ContactUs';
import FAQ from '@/components/main/FAQ';
import QubifyHeroSection from '@/components/main/Hero';
import Solutions from '@/components/main/Solutions';
import Testimonials from '@/components/main/Testimonials';
import TrustedByComponent from '@/components/main/TrustedPartners';
import WhyUs from '@/components/main/WhyUs';
import React from 'react';

export default function Home() {
  return (
    <div className="flex flex-col w-full h-full justify-center gap-16">
      <QubifyHeroSection />
      {/* <TrustedByComponent /> */}
      <AboutUs />
      <Solutions />
      <WhyUs />
      <FAQ />
      <Testimonials />
      <ContactUs />
    </div>
  );
}
