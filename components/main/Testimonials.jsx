import React from 'react';
import { InfiniteMovingCards } from '../ui/infinite-moving-cards';

const Testimonials = () => {
  // Testimonial data
  const testimonials = [
    {
      id: 1,
      quote:
        'The tenant management tools are fantastic. Communication is seamless, and keeping track of leases and payments has never been easier. Highly recommend Azura!',
      name: 'JIMMY COOPER',
      title: 'CTO',
    },
    {
      id: 2,
      quote:
        'The tenant management tools are fantastic. Communication is seamless, and keeping track of leases and payments has never been easier. Highly recommend Azura!',
      name: 'JIMMY COOPER',
      title: 'CTO',
    },
    {
      id: 3,
      quote:
        'The tenant management tools are fantastic. Communication is seamless, and keeping track of leases and payments has never been easier. Highly recommend Azura!',
      name: 'JIMMY COOPER',
      title: 'CTO',
    },
    {
      id: 4,
      quote:
        'The tenant management tools are fantastic. Communication is seamless, and keeping track of leases and payments has never been easier. Highly recommend Azura!',
      name: 'JIMMY COOPER',
      title: 'CTO',
    },
    {
      id: 5,
      quote:
        'The tenant management tools are fantastic. Communication is seamless, and keeping track of leases and payments has never been easier. Highly recommend Azura!',
      name: 'JIMMY COOPER',
      title: 'CTO',
    },
  ];

  return (
    <div className="w-full py-12 bg-white">
      <div className="w-full px-0">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="bg-base-green px-3 py-1 rounded-full text-sm font-medium">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-1 text-gray-900">
            What Our Happy Clients
          </h2>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
            Are Saying
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Hear from satisfied clients who have transformed their property
            management experience with our platform.
          </p>
        </div>

        {/* First row - moving right to left */}
        <div className="py-2">
          <InfiniteMovingCards
            items={testimonials}
            direction="right"
            speed="normal"
            pauseOnHover={true}
          />
        </div>

        {/* Second row - moving left to right */}
        <div className="py-2">
          <InfiniteMovingCards
            items={testimonials.slice().reverse()}
            direction="left"
            speed="normal"
            pauseOnHover={true}
          />
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
