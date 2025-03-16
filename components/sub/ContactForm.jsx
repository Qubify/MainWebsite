'use client';

import React, { useState } from 'react';
import { toast } from 'sonner';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [id]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      toast.error('Please fill out all fields');
      return;
    }

    setLoading(true);

    // Use toast.promise for async handling and notifications
    await toast.promise(
      new Promise(async (resolve, reject) => {
        try {
          const res = await fetch('/api/ContactUs', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData),
          });

          const data = await res.json();

          if (res.ok) {
            resolve(data.message || 'Message sent successfully!');
            setFormData({
              name: '',
              email: '',
              message: '',
            });
          } else {
            reject(data.message || 'Failed to send message');
          }
        } catch (error) {
          reject(error.message || 'Something went wrong');
        }
      }),
      {
        loading: 'Sending message...',
        success: (msg) => msg,
        error: (msg) => msg,
      }
    );

    setLoading(false);
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div>
        <label htmlFor="name" className="block text-white mb-2">
          Name
        </label>
        <input
          type="text"
          id="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Name"
          className="w-full px-4 py-3 bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-base-green"
          disabled={loading}
        />
      </div>

      <div>
        <label htmlFor="email" className="block text-white mb-2">
          Email
        </label>
        <input
          type="email"
          id="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="name@email.com"
          className="w-full px-4 py-3 bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-base-green"
          disabled={loading}
        />
      </div>

      <div>
        <label htmlFor="message" className="block text-white mb-2">
          Message
        </label>
        <textarea
          id="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Message"
          rows={6}
          className="w-full px-4 py-3 bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-base-green"
          disabled={loading}
        ></textarea>
      </div>

      <button
        type="submit"
        className={`w-full py-3 px-6 bg-base-green text-black font-semibold rounded-lg hover:bg-base-green/90 transition-colors ${
          loading ? 'opacity-50 cursor-not-allowed' : ''
        }`}
        disabled={loading}
      >
        {loading ? 'Submitting...' : 'Submit'}
      </button>
    </form>
  );
};

export default ContactForm;
