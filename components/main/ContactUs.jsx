'use client';

import React from 'react';
import { InteractiveGridPattern } from '../magicui/interactive-grid-pattern';
import ContactForm from '../sub/ContactForm';

const ContactUs = () => {
  return (
    <div className="relative w-full py-16 overflow-hidden" id="contact">
      <div className="relative z-10 max-w-6xl mx-auto px-4">
        <div className="relative bg-black backdrop-blur-sm rounded-3xl p-12 shadow-xl border border-gray-800 overflow-hidden">
          {/* Grid Background Pattern moved inside the form container */}
          <InteractiveGridPattern className="absolute inset-0 opacity-40" />

          <div className="relative z-10 flex flex-col md:flex-row gap-10">
            {/* Left side - Contact Information */}
            <div className="md:w-1/2">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-2 inline-block">
                Get in Touch <span className="text-base-green">with</span> Us
              </h2>
              <p className="text-gray-300 mb-12 inline-block">
                Let's discuss how Qubify Innovations can help transform your
                business.
              </p>

              <div className="space-y-6">
                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-gray-800 rounded-lg">
                    <svg
                      className="h-6 w-6 text-gray-400"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-white font-medium">
                      Vishnupur, Kovvada Rd, Kovvada,
                      <br />
                      Andhra Pradesh 534202
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-gray-800 rounded-lg">
                    <svg
                      className="h-6 w-6 text-gray-400"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      />
                    </svg>
                  </div>
                  <p className="text-white font-medium">+91 7989503377</p>
                </div>

                {/* Email */}
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-gray-800 rounded-lg">
                    <svg
                      className="h-6 w-6 text-gray-400"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <p className="text-white font-medium">info@qubifyin.com</p>
                </div>
              </div>
            </div>

            {/* Right side - Contact Form */}
            <div className="md:w-1/2">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
