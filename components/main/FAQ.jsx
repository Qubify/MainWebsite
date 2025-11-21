import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { faqData } from '@/constants/faq';

const FAQ = () => {
  return (
    <div className="w-full max-full mx-auto p-6 px-32 ">
      <div className="flex flex-col md:flex-row">
        {/* Left side - FAQ header */}
        <div className="md:w-1/3 mb-8 md:mb-0 md:pr-8">
          <span className="bg-base-green px-3 py-1 rounded-full text-sm font-medium">
            FAQ'S
          </span>
          <h1 className="text-4xl font-bold mt-4 mb-2">
            Frequently Asked Questions
          </h1>
          <p className="text-gray-600">Ask any questions</p>
          <a
            href="mailto:hari@qubify.com"
            className="text-base-purple font-medium"
          >
            info@qubifyin.com
          </a>
        </div>

        {/* Right side - FAQ content */}
        <div className="md:w-2/3">
          <Accordion type="single" collapsible className="w-full">
            {faqData.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-lg font-medium py-4">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="py-4 text-gray-600">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
