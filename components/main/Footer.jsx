import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="border-t border-gray-200 py-12 bg-[#F0F0F2]">
      <div className="container mx-auto px-4 pl-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Logo and Newsletter Section - Wider column */}
          <div className="col-span-1 md:col-span-5">
            <Link href="/">
              <Image
                src="/Logo-black.png"
                alt="Qubify Logo"
                width={120}
                height={40}
                className="mb-4"
              />
            </Link>
            <h3 className="font-medium text-lg mb-2">Subscribe</h3>
            <p className="text-gray-600 text-sm mb-4">
              Join our newsletter to stay up to date on features and releases.
            </p>
            <div className="flex">
              <div className="relative flex-grow mr-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button className="bg-black text-white px-6 py-2 rounded-full hover:bg-gray-800 transition">
                Subscribe
              </button>
            </div>
            <p className="text-gray-500 text-xs mt-4">
              By subscribing you agree to with our{' '}
              <Link href="/privacy-policy" className="text-gray-700 underline">
                Privacy Policy
              </Link>
            </p>
          </div>

          {/* Spacer for increased gap */}
          <div className="hidden md:block md:col-span-1"></div>

          {/* Quick Links Section */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="font-medium text-lg mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-gray-600 hover:text-gray-900">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-gray-600 hover:text-gray-900"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-gray-600 hover:text-gray-900"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-gray-600 hover:text-gray-900"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Products Section */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="font-medium text-lg mb-4">Products</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/ai-assistant"
                  className="text-gray-600 hover:text-gray-900"
                >
                  AI Assistant
                </Link>
              </li>
              <li>
                <Link
                  href="/mobile-app"
                  className="text-gray-600 hover:text-gray-900"
                >
                  Mobile App
                </Link>
              </li>
              <li>
                <Link
                  href="/account"
                  className="text-gray-600 hover:text-gray-900"
                >
                  Account
                </Link>
              </li>
              <li>
                <Link
                  href="/market"
                  className="text-gray-600 hover:text-gray-900"
                >
                  Market
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Section */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="font-medium text-lg mb-4">Company</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/about"
                  className="text-gray-600 hover:text-gray-900"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="text-gray-600 hover:text-gray-900"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/support"
                  className="text-gray-600 hover:text-gray-900"
                >
                  Support
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-gray-600 hover:text-gray-900"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright and social links */}
        <div className="mt-12 pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-600 text-sm mb-4 md:mb-0">
            Copyright © 2025. All Rights Reserved
          </p>
          <div className="flex space-x-6">
            <Link
              href="https://facebook.com"
              className="text-gray-600 hover:text-gray-900"
            >
              <FaFacebookF size={20} />
            </Link>
            <Link
              href="https://twitter.com"
              className="text-gray-600 hover:text-gray-900"
            >
              <FaTwitter size={20} />
            </Link>
            <Link
              href="https://instagram.com"
              className="text-gray-600 hover:text-gray-900"
            >
              <FaInstagram size={20} />
            </Link>
            <Link
              href="https://youtube.com"
              className="text-gray-600 hover:text-gray-900"
            >
              <FaYoutube size={20} />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
