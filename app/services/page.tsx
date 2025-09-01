'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function Services() {
  return (
    <div className="min-h-screen">
      <Header theme="dark" /> 
      
      {/* Hero Section */}
      <section
  className="py-32 bg-cover bg-center relative"
  style={{
    backgroundImage: "linear-gradient(to bottom right, rgba(0,0,0,0.35), rgba(0,0,0,0.35)), url('/images/Frame 34 (2).png')",
  }}
>
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Our Services
          </h1>
          <p className="text-xl md:text-2xl text-white leading-relaxed">
            Comprehensive solutions for exosome research and therapeutic development
          </p>
        </div>
      </section>

      {/* Organ Targeting Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Targeted EV Delivery
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Precision targeting for organ-specific therapeutic delivery
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-2xl p-8 text-center hover:scale-105 transition-transform duration-300">
              <img 
                src="https://readdy.ai/api/search-image?query=Medical%20illustration%20of%20human%20heart%20anatomy%20with%20exosome%20targeting%2C%20cardiovascular%20system%20visualization%2C%20red%20color%20scheme%2C%20scientific%20diagram%20showing%20cardiac%20tissue%20delivery%20for%20therapeutic%20applications&width=200&height=200&seq=heart-targeting&orientation=squarish"
                alt="Heart Targeting"
                className="w-24 h-24 mx-auto mb-6 object-contain"
              />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Heart</h3>
              <p className="text-gray-600">
                Cardiac tissue regeneration and cardiovascular disease treatment through targeted exosome delivery.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 text-center hover:scale-105 transition-transform duration-300">
              <img 
                src="https://readdy.ai/api/search-image?query=Medical%20illustration%20of%20human%20lungs%20anatomy%20with%20exosome%20targeting%2C%20respiratory%20system%20visualization%2C%20blue%20color%20scheme%2C%20scientific%20diagram%20showing%20pulmonary%20tissue%20delivery%20for%20therapeutic%20applications&width=200&height=200&seq=lung-targeting&orientation=squarish"
                alt="Lung Targeting"
                className="w-24 h-24 mx-auto mb-6 object-contain"
              />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Lung</h3>
              <p className="text-gray-600">
                Respiratory disorder treatment and lung tissue repair using specialized exosome formulations.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-8 text-center hover:scale-105 transition-transform duration-300">
              <img 
                src="https://readdy.ai/api/search-image?query=Medical%20illustration%20of%20human%20liver%20anatomy%20with%20exosome%20targeting%2C%20hepatic%20system%20visualization%2C%20green%20color%20scheme%2C%20scientific%20diagram%20showing%20liver%20tissue%20delivery%20for%20therapeutic%20applications&width=200&height=200&seq=liver-targeting&orientation=squarish"
                alt="Liver Targeting"
                className="w-24 h-24 mx-auto mb-6 object-contain"
              />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Liver</h3>
              <p className="text-gray-600">
                Hepatic regeneration and liver disease therapy through precision-targeted exosome platforms.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-8 text-center hover:scale-105 transition-transform duration-300">
              <img 
                src="https://readdy.ai/api/search-image?query=Medical%20illustration%20of%20human%20brain%20anatomy%20with%20exosome%20targeting%2C%20neurological%20system%20visualization%2C%20purple%20color%20scheme%2C%20scientific%20diagram%20showing%20brain%20tissue%20delivery%20for%20therapeutic%20applications&width=200&height=200&seq=brain-targeting&orientation=squarish"
                alt="Brain Targeting"
                className="w-24 h-24 mx-auto mb-6 object-contain"
              />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Brain</h3>
              <p className="text-gray-600">
                Neurological disorder treatment and brain tissue repair via blood-brain barrier crossing exosomes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Service Categories */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                <i className="ri-flask-line text-2xl text-blue-600"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Process Development</h3>
              <ul className="space-y-3">
                <li className="flex items-center space-x-3">
                  <i className="ri-check-line text-green-500"></i>
                  <span className="text-gray-700">Custom media optimization</span>
                </li>
                <li className="flex items-center space-x-3">
                  <i className="ri-check-line text-green-500"></i>
                  <span className="text-gray-700">Scalability assessment</span>
                </li>
                <li className="flex items-center space-x-3">
                  <i className="ri-check-line text-green-500"></i>
                  <span className="text-gray-700">Quality control protocols</span>
                </li>
                <li className="flex items-center space-x-3">
                  <i className="ri-check-line text-green-500"></i>
                  <span className="text-gray-700">Regulatory compliance</span>
                </li>
                <li className="flex items-center space-x-3">
                  <i className="ri-check-line text-green-500"></i>
                  <span className="text-gray-700">Technology transfer</span>
                </li>
              </ul>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                <i className="ri-settings-line text-2xl text-green-600"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Engineered EVs</h3>
              <ul className="space-y-3">
                <li className="flex items-center space-x-3">
                  <i className="ri-check-line text-green-500"></i>
                  <span className="text-gray-700">Surface modification</span>
                </li>
                <li className="flex items-center space-x-3">
                  <i className="ri-check-line text-green-500"></i>
                  <span className="text-gray-700">Targeting ligand conjugation</span>
                </li>
                <li className="flex items-center space-x-3">
                  <i className="ri-check-line text-green-500"></i>
                  <span className="text-gray-700">Cargo loading optimization</span>
                </li>
                <li className="flex items-center space-x-3">
                  <i className="ri-check-line text-green-500"></i>
                  <span className="text-gray-700">Stability enhancement</span>
                </li>
                <li className="flex items-center space-x-3">
                  <i className="ri-check-line text-green-500"></i>
                  <span className="text-gray-700">Bioactivity validation</span>
                </li>
              </ul>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                <i className="ri-truck-line text-2xl text-purple-600"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Therapeutic Cargo Delivery</h3>
              <ul className="space-y-3">
                <li className="flex items-center space-x-3">
                  <i className="ri-check-line text-green-500"></i>
                  <span className="text-gray-700">Drug encapsulation</span>
                </li>
                <li className="flex items-center space-x-3">
                  <i className="ri-check-line text-green-500"></i>
                  <span className="text-gray-700">RNA therapeutic loading</span>
                </li>
                <li className="flex items-center space-x-3">
                  <i className="ri-check-line text-green-500"></i>
                  <span className="text-gray-700">Protein delivery systems</span>
                </li>
                <li className="flex items-center space-x-3">
                  <i className="ri-check-line text-green-500"></i>
                  <span className="text-gray-700">Release kinetics tuning</span>
                </li>
                <li className="flex items-center space-x-3">
                  <i className="ri-check-line text-green-500"></i>
                  <span className="text-gray-700">Efficacy optimization</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Collaboration Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Partnership Opportunities
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Collaborative research and development programs for advancing exosome therapeutics
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-gray-900">Research Collaborations</h3>
              <p className="text-gray-600 leading-relaxed">
                Partner with our team of experts for cutting-edge exosome research. We offer joint research programs, 
                technology licensing, and collaborative development opportunities for academic institutions and biotechnology companies.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <i className="ri-university-line text-blue-600 text-xl mt-1"></i>
                  <div>
                    <h4 className="font-semibold text-gray-900">Academic Partnerships</h4>
                    <p className="text-gray-600 text-sm">Sponsored research programs and joint grant applications</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <i className="ri-building-line text-blue-600 text-xl mt-1"></i>
                  <div>
                    <h4 className="font-semibold text-gray-900">Industry Collaborations</h4>
                    <p className="text-gray-600 text-sm">Technology licensing and co-development agreements</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <i className="ri-government-line text-blue-600 text-xl mt-1"></i>
                  <div>
                    <h4 className="font-semibold text-gray-900">Government Programs</h4>
                    <p className="text-gray-600 text-sm">SBIR/STTR grants and public-private partnerships</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <img 
                src="https://readdy.ai/api/search-image?query=Scientific%20collaboration%20meeting%20with%20researchers%20discussing%20exosome%20technology%2C%20modern%20conference%20room%20with%20biotech%20professionals%2C%20collaborative%20research%20environment%2C%20partnership%20and%20innovation%20in%20pharmaceutical%20industry&width=600&height=400&seq=collaboration&orientation=landscape"
                alt="Research Collaboration"
                className="w-full rounded-2xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}