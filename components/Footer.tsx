'use client';

import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="col-span-1">
            <Image 
                      src="/images/Gene Front FINAL 1.png" 
                      alt="Genefront Logo" 
                      width={136} 
                      height={60} 
                      className="object-contain relative -left-1 -top-3"
                    />
            <p className="text-gray-400 text-sm leading-relaxed">
              Innovating with Exosomes & Diagnostics for a Healthier Future. Leading California-based biotech company specializing in hiPSC-derived exosomes.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <div className="space-y-2">
              <Link href="/about" className="block text-gray-400 hover:text-white transition-colors cursor-pointer">
                About Us
              </Link>
              <Link href="/technology" className="block text-gray-400 hover:text-white transition-colors cursor-pointer">
                Our Technology
              </Link>
              <Link href="/news" className="block text-gray-400 hover:text-white transition-colors cursor-pointer">
                News & Updates
              </Link>
              <Link href="/contact" className="block text-gray-400 hover:text-white transition-colors cursor-pointer">
                Contact Us
              </Link>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Solutions</h3>
            <div className="space-y-2">
              <Link href="/products" className="block text-gray-400 hover:text-white transition-colors cursor-pointer">
                Products
              </Link>
              <Link href="/services" className="block text-gray-400 hover:text-white transition-colors cursor-pointer">
                Services
              </Link>
              <div className="text-gray-400">hiPSC Derived EVs</div>
              <div className="text-gray-400">CE-marked Diagnostics</div>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-2">
                <i className="ri-map-pin-line text-blue-400 mt-1"></i>
                <div className="text-gray-400 text-sm">
                  1234 Biotech Drive<br />
                  San Francisco, CA 94158
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <i className="ri-phone-line text-blue-400"></i>
                <span className="text-gray-400 text-sm">(555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-2">
                <i className="ri-mail-line text-blue-400"></i>
                <span className="text-gray-400 text-sm">info@genefront.com</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2024 Genefront Inc. All rights reserved.
          </p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <div className="text-gray-400 text-sm cursor-pointer hover:text-white transition-colors">
              Privacy Policy
            </div>
            <div className="text-gray-400 text-sm cursor-pointer hover:text-white transition-colors">
              Terms of Service
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}