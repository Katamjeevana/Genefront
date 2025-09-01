'use client';

import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { Download } from "lucide-react";

export default function Home() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen relative">

       <div 
          className="absolute  h-screen w-full "
          style={{
            backgroundImage: `url('/images/img.png')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            
          }}
        ></div>

         <div className="relative z-10">
         <Header />
     
      
      {/* Hero Section */}
      <section className="h-screen flex items-center overflow-hidden">
  <div className="relative z-10 max-w-4xl px-6 ml-4 sm:ml-8 md:ml-12 lg:ml-16 text-left -mt-20">
  <h1 className="text-2xl sm:text-3xl md:text-5xl md:text-left lg:text-6xl text-white leading-tight">
    Innovating with
    <br />
    <span className="font-bold block mt-4 text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white">
      Extracellular vesicles
    </span>
  </h1>
    
    <p className="text-lg text-white mb-10 mt-4 max-w-2xl">
      Leading the future of biotechnology through hiPSC-derived extracellular vesicles, advanced diagnostics, and scalable bioprocessing solutions.
    </p>
    
    <div className="flex flex-col sm:flex-row gap-4 justify-start">
      <Link 
        href="/products" 
        className="bg-blue-600 text-white px-8 py-4 rounded-[16px] text-lg font-semibold 
                   hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 whitespace-nowrap cursor-pointer">
        Explore Our Products
      </Link>
      <Link 
        href="/technology" 
        className="border-2 border-white-600 text-white px-8 py-4 rounded-[16px] text-lg font-semibold 
                   hover:bg-blue-600 hover:text-white transition-all duration-300 whitespace-nowrap cursor-pointer">
        Our Technology
      </Link>
    </div>
  </div>
</section>

      </div>

      {/* Feature Circles Section */}
    <section className="py-20 bg-white">
  <div className="max-w-6xl mx-auto px-6">
    {/* Section Header */}
    <div className="text-center mb-16">
      <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
        Our Core Technologies
      </h2>
      <p className="text-xl text-gray-600 max-w-3xl mx-auto">
        Pioneering the next generation of exosome-based therapeutics through innovative hiPSC technologies
      </p>
    </div>

    {/* Cards Container */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-10">
      {/* Card 1 */}
      <div className="bg-white shadow-lg rounded-2xl p-6 flex flex-col items-center text-center border hover:shadow-md transition">
        <div className="flex items-center justify-center mb-4">
          <Image src="/images/DIV-80.png" alt="Microscope Icon" width={78} height={48} />
        </div>
        <h3 className="text-2xl font-bold mt-1 mb-2">hiPSC <br/> Derived EVs</h3>
        <p className="text-gray-600 mb-6 text-sm">
          Revolutionary extracellular vesicles derived from human induced pluripotent stem cells for therapeutic applications.
        </p>
        <button className="flex items-center gap-2 border border-black px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-100 transition">
          <Download className="w-5 h-5" /> Download Catalogue
        </button>
      </div>

      {/* Card 2 */}
      <div className="bg-white shadow-lg rounded-2xl p-6 flex flex-col items-center text-center border hover:shadow-md transition">
        <div className="flex items-center justify-center mb-4">
          <Image src="/images/DIV-95.png" alt="Microscope Icon" width={78} height={48} />
        </div>
        <h3 className="text-2xl font-bold mt-1 mb-2">Engineered hiPSC Derived EVs</h3>
        <p className="text-gray-600 mb-6 text-sm">
          Precisely engineered extracellular vesicles with enhanced targeting capabilities and therapeutic payload delivery systems.
        </p>
        <button className="flex items-center gap-2 border border-black px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-100 transition">
          <Download className="w-5 h-5" /> Download Catalogue
        </button>
      </div>

      {/* Card 3 */}
      <div className="bg-white shadow-lg rounded-2xl p-6 flex flex-col items-center text-center border hover:shadow-md transition">
        <div className="flex items-center justify-center mb-4">
          <Image src="/images/DIV-110.png" alt="Microscope Icon" width={78} height={48} />
        </div>
        <h3 className="text-2xl font-bold mt-1 mb-2">Sustained Release hiPSC Derived EVs</h3>
        <p className="text-gray-600 mb-6 text-sm">
          Proprietary formulation providing controlled and sustained release of therapeutic extracellular vesicles.
        </p>
        <button className="flex items-center gap-2 border border-black px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-100 transition">
          <Download className="w-5 h-5" /> Download Catalogue
        </button>
      </div>

      {/* Card 4 */}
      <div className="bg-white shadow-lg rounded-2xl p-6 flex flex-col items-center text-center border hover:shadow-md transition">
        <div className="flex items-center justify-center mb-4">
          <Image src="/images/DIV-80 (1).png" alt="Microscope Icon" width={78} height={48} />
        </div>
        <h3 className="text-2xl font-bold mt-1 mb-2">IVD Products</h3>
        <p className="text-gray-600 mb-6 text-sm">
          In Vitro Diagnostic products for infectious, metabolic, reproductive, and cancer biomarker detection.
        </p>
        <button className="flex items-center gap-2 border border-black px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-100 transition">
          <Download className="w-5 h-5" /> Download Catalogue
        </button>
      </div>
    </div>
  </div>
</section>


      {/* Bioprocessing Solutions Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Bioprocessing Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Scalable production systems for exosome manufacturing and quality assurance
            </p>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                <i className="ri-test-tube-line text-2xl text-blue-600"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">2D Clone Systems</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                Traditional monolayer cell culture systems optimized for high-yield exosome production with consistent quality metrics and reproducible results.
              </p>
              <img 
                src="https://readdy.ai/api/search-image?query=2D%20cell%20culture%20plates%20with%20monolayer%20cells%20producing%20exosomes%2C%20laboratory%20bioprocessing%20equipment%2C%20clean%20scientific%20illustration%20with%20blue%20accents%2C%20pharmaceutical%20manufacturing%20visualization&width=400&height=250&seq=2d-clones&orientation=landscape"
                alt="2D Clone Systems"
                className="w-full h-48 object-cover rounded-lg"
              />
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                <i className="ri-bubble-chart-line text-2xl text-green-600"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">3D Clone Systems</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                Advanced three-dimensional cell culture platforms that mimic physiological conditions for enhanced exosome production and bioactivity.
              </p>
              <img 
                src="https://readdy.ai/api/search-image?query=3D%20cell%20culture%20spheroids%20and%20organoids%20in%20bioreactors%2C%20advanced%20bioprocessing%20technology%2C%20green%20scientific%20illustration%2C%20three-dimensional%20cellular%20structures%20for%20pharmaceutical%20research&width=400&height=250&seq=3d-clones&orientation=landscape"
                alt="3D Clone Systems"
                className="w-full h-48 object-cover rounded-lg"
              />
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                <Image 
            src="/images/DIV-146.png"   // <-- your image in public/images
            alt="Microscope Icon"
            width={78} 
            height={48} 
          />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Large-Scale Production</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                Industrial-scale bioreactor systems with GMP compliance for commercial exosome manufacturing and pharmaceutical-grade production.
              </p>
              <img 
                src="https://readdy.ai/api/search-image?query=Large-scale%20bioreactor%20facility%20for%20exosome%20production%2C%20industrial%20bioprocessing%20equipment%2C%20purple%20accents%2C%20GMP%20compliant%20pharmaceutical%20manufacturing%20plant%2C%20professional%20biotechnology%20facility&width=400&height=250&seq=large-scale&orientation=landscape"
                alt="Large-Scale Production"
                className="w-full h-48 object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 md:py-20 w-full max-w-[95%] sm:max-w-[700px] md:max-w-[900px] lg:max-w-[1200px] mb-12 sm:mb-16 md:mb-20 mx-auto rounded-[20px] sm:rounded-[24px] md:rounded-[30px] bg-gradient-to-r from-[#22C55E] to-[#15803D]">
  <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
    <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-white mb-4 sm:mb-6">
      Ready to Advance Your Research?
    </h2>
    <p className="text-base sm:text-lg md:text-xl text-blue-100 mb-6 sm:mb-8 md:mb-10 leading-relaxed">
      Partner with Genefront Inc for cutting-edge exosome technologies and diagnostic solutions. 
      Let's innovate together for a healthier future.
    </p>
    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
      <Link
        href="/contact"
        className="bg-white text-[#16A34A] px-6 sm:px-8 py-3 sm:py-4 rounded-[12px] sm:rounded-[16px] text-base sm:text-lg font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 whitespace-nowrap cursor-pointer"
      >
        Get In Touch
      </Link>
      <Link
        href="/products"
        className="border-2 border-white text-white px-6 sm:px-8 py-3 sm:py-4 rounded-[12px] sm:rounded-[16px] text-base sm:text-lg font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300 whitespace-nowrap cursor-pointer"
      >
        View Our Products
      </Link>
    </div>
  </div>
</section>


      <Footer />
    </div>
  );
}
