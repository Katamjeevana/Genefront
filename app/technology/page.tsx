'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function Technology() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen">
      <Header theme="dark" /> 
      
      {/* Hero Section */}
      <section className="relative py-32 overflow-hidden">
        <div
  className="absolute inset-0"
  style={{
    backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('/images/Frame 34.png')`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    transform: `translateY(${scrollY * 0.3}px)`
  }}
></div>
        
        
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Our Technology
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 leading-relaxed">
            Advanced workflows from hiPSC to therapeutic exosomes
          </p>
        </div>
      </section>

      {/* Workflow Diagram Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              End-to-End Workflow
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From hiPSC cultivation to biomedical applications with GMP compliance and scalability
            </p>
          </div>
          
          <div className="relative">
            <div className="grid lg:grid-cols-3 gap-8 mb-12">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 text-center">
                <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <i className="ri-dna-line text-3xl text-white"></i>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">hiPSC Cultivation</h3>
                <p className="text-gray-600 leading-relaxed">
                  Human induced pluripotent stem cell expansion using our proprietary media formulations and controlled culture conditions.
                </p>
              </div>
              
              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-8 text-center">
                <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <i className="ri-microscope-line text-3xl text-white"></i>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Exosome Production</h3>
                <p className="text-gray-600 leading-relaxed">
                  Optimized bioprocessing systems for high-yield exosome harvesting with consistent quality and bioactivity profiles.
                </p>
              </div>
              
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-8 text-center">
                <div className="w-20 h-20 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <i className="ri-heart-pulse-line text-3xl text-white"></i>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Biomedical Applications</h3>
                <p className="text-gray-600 leading-relaxed">
                  Therapeutic delivery systems for regenerative medicine, drug delivery, and diagnostic applications.
                </p>
              </div>
            </div>
            
            <div className="text-center">
              <img 
                src="https://readdy.ai/api/search-image?query=Scientific%20workflow%20diagram%20showing%20hiPSC%20to%20exosome%20production%20process%2C%20biotech%20flowchart%20illustration%2C%20arrows%20connecting%20cell%20culture%20to%20therapeutic%20applications%2C%20professional%20pharmaceutical%20research%20visualization&width=1200&height=400&seq=workflow&orientation=landscape"
                alt="Workflow Diagram"
                className="w-full max-w-5xl mx-auto rounded-2xl shadow-lg"
              />
            </div>
            <div className='relative top-10 '>
                       <Image 
                          src="/images/IMG-92.png"   // <-- your image in public/images
                          alt="Microscope Icon"
                          width={78} 
                          height={48} 
                          className="w-full max-w-5xl mx-auto rounded-2xl shadow-lg"
                        />
            </div>

          </div>
        </div>
      </section>

      {/* Technology Features */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-8">
                GMP Compliance & Quality Assurance
              </h2>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center mt-1">
                    <i className="ri-check-line text-white text-sm"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">FDA-Compliant Manufacturing</h3>
                    <p className="text-gray-600">State-of-the-art facilities meeting current Good Manufacturing Practices for pharmaceutical-grade exosome production.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center mt-1">
                    <i className="ri-check-line text-white text-sm"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Scalable Production</h3>
                    <p className="text-gray-600">From research-scale to industrial manufacturing with consistent quality metrics and reproducible protocols.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center mt-1">
                    <i className="ri-check-line text-white text-sm"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Biomedical Value</h3>
                    <p className="text-gray-600">Proven therapeutic potential across multiple disease areas with extensive preclinical validation.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <img 
                src="https://readdy.ai/api/search-image?query=GMP%20compliant%20biotech%20facility%20interior%2C%20clean%20room%20manufacturing%20environment%2C%20pharmaceutical%20quality%20control%20laboratory%2C%20professional%20biotechnology%20production%20floor%20with%20advanced%20equipment%20and%20safety%20protocols&width=600&height=500&seq=gmp-facility&orientation=portrait"
                alt="GMP Facility"
                className="w-full rounded-2xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Innovation Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Cutting-Edge Innovation
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Pioneering research and development in exosome technology
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Research Partnerships</h3>
              <ul className="space-y-4">
                <li className="flex items-center space-x-3">
                  <i className="ri-university-line text-blue-600"></i>
                  <span className="text-gray-700">Leading academic institutions</span>
                </li>
                <li className="flex items-center space-x-3">
                  <i className="ri-hospital-line text-blue-600"></i>
                  <span className="text-gray-700">Clinical research centers</span>
                </li>
                <li className="flex items-center space-x-3">
                  <i className="ri-global-line text-blue-600"></i>
                  <span className="text-gray-700">International collaborations</span>
                </li>
                <li className="flex items-center space-x-3">
                  <i className="ri-award-line text-blue-600"></i>
                  <span className="text-gray-700">Patent portfolio development</span>
                </li>
              </ul>
            </div>
            
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Technology Platforms</h3>
              <ul className="space-y-4">
                <li className="flex items-center space-x-3">
                  <i className="ri-cpu-line text-green-600"></i>
                  <span className="text-gray-700">AI-driven optimization</span>
                </li>
                <li className="flex items-center space-x-3">
                  <i className="ri-dashboard-line text-green-600"></i>
                  <span className="text-gray-700">Real-time monitoring systems</span>
                </li>
                <li className="flex items-center space-x-3">
                  <i className="ri-test-tube-line text-green-600"></i>
                  <span className="text-gray-700">Automated bioprocessing</span>
                </li>
                <li className="flex items-center space-x-3">
                  <i className="ri-shield-check-line text-green-600"></i>
                  <span className="text-gray-700">Quality control systems</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}