'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useState } from 'react';

export default function Products() {
  const [activeTab, setActiveTab] = useState('exosomes');

  const tabs = [
    { id: 'exosomes', label: 'Exosomes', icon: 'ri-bubble-chart-line' },
    { id: 'media', label: 'Cell & Exosome Media', icon: 'ri-test-tube-line' },
    { id: 'sustained', label: 'Sustained Release EVs', icon: 'ri-time-line' },
    { id: 'diagnostics', label: 'CE-marked Diagnostics', icon: 'ri-health-book-line' }
  ];

  return (
    <div className="min-h-screen">
      <Header theme="dark" /> 
       
      {/* Hero Section */}
      <section
  className="py-32 bg-cover bg-center relative"
  style={{
    backgroundImage: "linear-gradient(to bottom right, rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('/images/Frame 34 (1).png')",
  }}
>
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Our Products
          </h1>
          <p className="text-xl md:text-2xl text-white leading-relaxed">
            Comprehensive portfolio of exosome technologies and diagnostic solutions
          </p>
        </div>
      </section>

      {/* Product Tabs */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap justify-center mb-12">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-6 py-3 mx-2 mb-4 rounded-full font-semibold transition-all duration-300 whitespace-nowrap cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <i className={`${tab.icon} text-lg`}></i>
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Exosomes Tab */}
          {activeTab === 'exosomes' && (
            <div className="space-y-16">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-gray-900 mb-4">hiPSC Derived Exosomes</h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  Premium quality extracellular vesicles for therapeutic and research applications
                </p>
              </div>
              
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-6">Upstream Processing</h3>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <i className="ri-flask-line text-blue-600 text-xl mt-1"></i>
                      <div>
                        <h4 className="font-semibold text-gray-900">Cell Culture Optimization</h4>
                        <p className="text-gray-600">Proprietary media formulations for maximum extra cellular vesicles yield</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <i className="ri-settings-line text-blue-600 text-xl mt-1"></i>
                      <div>
                        <h4 className="font-semibold text-gray-900">Bioreactor Systems</h4>
                        <p className="text-gray-600">Scalable production from lab to industrial scale</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <i className="ri-shield-check-line text-blue-600 text-xl mt-1"></i>
                      <div>
                        <h4 className="font-semibold text-gray-900">Quality Control</h4>
                        <p className="text-gray-600">Comprehensive characterization and validation protocols</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div>
                  <img 
                    src="https://readdy.ai/api/search-image?query=Scientific%20process%20diagram%20showing%20upstream%20exosome%20processing%20steps%2C%20cell%20culture%20bioreactors%20and%20harvesting%20equipment%2C%20clean%20biotech%20illustration%20with%20blue%20accents%2C%20pharmaceutical%20upstream%20manufacturing%20workflow&width=600&height=400&seq=upstream&orientation=landscape"
                    alt="Upstream Processing"
                    className="w-full rounded-2xl shadow-lg"
                  />
                </div>
              </div>
              
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div className="order-2 lg:order-1">
                  <img 
                    src="https://readdy.ai/api/search-image?query=Downstream%20processing%20equipment%20for%20exosome%20purification%2C%20pharmaceutical%20vials%20with%20purified%20extracellular%20vesicles%2C%20clean%20laboratory%20setting%20with%20purification%20columns%20and%20quality%20control%20instruments&width=600&height=400&seq=downstream&orientation=landscape"
                    alt="Downstream Processing"
                    className="w-full rounded-2xl shadow-lg"
                  />
                </div>
                
                <div className="order-1 lg:order-2 relative 
                sm:-translate-x-4 sm:translate-y-4 
                md:-translate-x-8 md:translate-y-8 
                lg:translate-x-0 lg:translate-y-0">
                  <h3 className="text-3xl font-bold text-gray-900 mb-6">Downstream Processing</h3>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <i className="ri-filter-line text-green-600 text-xl mt-1"></i>
                      <div>
                        <h4 className="font-semibold text-gray-900">Purification Systems</h4>
                        <p className="text-gray-600">Advanced filtration and chromatography methods</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <i className="ri-medicine-bottle-line text-green-600 text-xl mt-1"></i>
                      <div>
                        <h4 className="font-semibold text-gray-900">Formulation & Packaging</h4>
                        <p className="text-gray-600">Sterile processing and pharmaceutical-grade packaging</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <i className="ri-truck-line text-green-600 text-xl mt-1"></i>
                      <div>
                        <h4 className="font-semibold text-gray-900">Cold Chain Distribution</h4>
                        <p className="text-gray-600">Temperature-controlled logistics and storage</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Cell & Exosome Media Tab */}
          {activeTab === 'media' && (
            <div className="space-y-12">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-gray-900 mb-4">Cell & Exosome Media</h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  Specialized media formulations optimized for exosome production
                </p>
              </div>
              
              <div className="grid md:grid-cols-3 gap-8">
                <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                    <i className="ri-expand-diagonal-line text-2xl text-blue-600"></i>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Expansion Media</h3>
                  <p className="text-gray-600 mb-6">
                    Optimized for rapid hiPSC expansion while maintaining pluripotency and exosome production capacity.
                  </p>
                  <ul className="text-sm text-gray-500 space-y-2">
                    <li>• Serum-free formulation</li>
                    <li>• GMP-compliant components</li>
                    <li>• Batch-tested for consistency</li>
                    <li>• Available in multiple volumes</li>
                  </ul>
                </div>
                
                <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                    <i className="ri-medicine-bottle-line text-2xl text-green-600"></i>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Bioreactor Feed</h3>
                  <p className="text-gray-600 mb-6">
                    Concentrated nutrient feed for continuous and fed-batch bioreactor operations.
                  </p>
                  <ul className="text-sm text-gray-500 space-y-2">
                    <li>• High-density formulation</li>
                    <li>• Optimized feeding schedule</li>
                    <li>• Scalable to 2000L systems</li>
                    <li>• Extended shelf life</li>
                  </ul>
                </div>
                
                <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                    <i className="ri-bubble-chart-line text-2xl text-purple-600"></i>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Exosome Media</h3>
                  <p className="text-gray-600 mb-6">
                    Specialized media designed specifically for maximum exosome yield and bioactivity.
                  </p>
                  <ul className="text-sm text-gray-500 space-y-2">
                    <li>• Exosome-depleted base</li>
                    <li>• Enhanced yield factors</li>
                    <li>• Minimal background contamination</li>
                    <li>• Research and GMP grades</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Sustained Release EVs Tab */}
          {activeTab === 'sustained' && (
            <div className="space-y-12">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-gray-900 mb-4">Sustained Release EVs</h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  Advanced coating technologies for controlled therapeutic delivery
                </p>
              </div>
              
              <div className="grid lg:grid-cols-2 gap-16 items-center">
                <div>
                  <img 
                    src="https://readdy.ai/api/search-image?query=Coated%20exosome%20with%20sustained%20release%20coating%20layers%2C%20scientific%20illustration%20showing%20controlled%20drug%20delivery%20mechanism%2C%20purple%20and%20blue%20gradient%20visualization%2C%20pharmaceutical%20nanotechnology%20graphics&width=600&height=500&seq=coated-exosome&orientation=portrait"
                    alt="Coated Exosome"
                    className="w-full rounded-2xl shadow-lg"
                  />
                </div>
                
                <div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-8">Coating Technology</h3>
                  
                  <div className="space-y-6">
                    <div className="bg-purple-50 rounded-xl p-6">
                      <h4 className="text-xl font-semibold text-gray-900 mb-3">Biodegradable Polymers</h4>
                      <p className="text-gray-600">FDA-approved polymer coatings for controlled release over days to weeks.</p>
                    </div>
                    
                    <div className="bg-blue-50 rounded-xl p-6">
                      <h4 className="text-xl font-semibold text-gray-900 mb-3">Targeted Delivery</h4>
                      <p className="text-gray-600">Surface modifications for tissue-specific targeting and enhanced bioavailability.</p>
                    </div>
                    
                    <div className="bg-green-50 rounded-xl p-6">
                      <h4 className="text-xl font-semibold text-gray-900 mb-3">Customizable Release</h4>
                      <p className="text-gray-600">Tunable release kinetics based on therapeutic requirements and applications.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* CE-marked Diagnostics Tab */}
          {activeTab === 'diagnostics' && (
            <div className="space-y-12">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-gray-900 mb-4">CE-marked Diagnostics</h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  Regulatory-approved diagnostic solutions for clinical applications
                </p>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-2xl p-6 text-center">
                  <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className="ri-virus-line text-2xl text-white"></i>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Infectious Disease</h3>
                  <p className="text-gray-600 text-sm">
                    Rapid detection of viral and bacterial pathogens using exosome-based biomarkers.
                  </p>
                </div>
                
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 text-center">
                  <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className="ri-pulse-line text-2xl text-white"></i>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Metabolic</h3>
                  <p className="text-gray-600 text-sm">
                    Metabolic disorder screening and monitoring through exosome analysis platforms.
                  </p>
                </div>
                
                <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6 text-center">
                  <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className="ri-parent-line text-2xl text-white"></i>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Reproductive</h3>
                  <p className="text-gray-600 text-sm">
                    Advanced reproductive health diagnostics and fertility assessment tools.
                  </p>
                </div>
                
                <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-6 text-center">
                  <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className="ri-shield-cross-line text-2xl text-white"></i>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Cancer</h3>
                  <p className="text-gray-600 text-sm">
                    Early detection and monitoring of oncological conditions using liquid biopsy.
                  </p>
                </div>
              </div>
              
              <div className="text-center pt-8">
                <button className="bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-blue-700 transition-colors whitespace-nowrap cursor-pointer">
                  <i className="ri-download-line mr-2"></i>
                  Download Catalog
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}