'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Image from 'next/image';

export default function About() {
  return (
    <div className="min-h-screen">
       <Header theme="dark" /> 
      
      {/* Hero Section */}
      <section
  className="py-32 bg-cover bg-center relative"
  style={{
    backgroundImage: "linear-gradient(to bottom right, rgba(0,0,0,0.35), rgba(0,0,0,0.35)), url('/images/Frame 34 (3).png')",
  }}
>
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
            About Genefront Inc
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 leading-relaxed">
            Pioneering the future of exosome therapeutics and diagnostics
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-8">Our Mission</h2>
              <p className="text-xl text-gray-600 leading-relaxed mb-8">
                To revolutionize healthcare through innovative exosome technologies that enable 
                precision medicine and improve patient outcomes worldwide.
              </p>
              <p className="text-gray-600 leading-relaxed">
                We are committed to developing cutting-edge hiPSC-derived exosome platforms 
                that address unmet medical needs in regenerative medicine, drug delivery, 
                and diagnostic applications. Our focus on quality, scalability, and regulatory 
                compliance ensures that our technologies can make a meaningful impact on global health.
              </p>
            </div>
            
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-8">Our Vision</h2>
              <p className="text-xl text-gray-600 leading-relaxed mb-8">
                To be the global leader in exosome-based therapeutics, enabling personalized 
                medicine for patients across diverse disease areas.
              </p>
              <p className="text-gray-600 leading-relaxed">
                We envision a future where exosome technologies provide safe, effective, 
                and accessible treatments for conditions ranging from cardiovascular disease 
                to neurological disorders. Through continuous innovation and strategic partnerships, 
                we aim to transform the landscape of modern medicine.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Leadership Team
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experienced leaders driving innovation in biotechnology and healthcare
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 text-center shadow-lg">
               <Image 
                          src="/images/IMG-74.png"   // <-- your image in public/images
                          alt="Microscope Icon"
                          width={128} 
                          height={128} 
                          className="mx-auto mb-4 rounded-full"
                        />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Sarvesh Adda, Ph.D</h3>
              <p className="text-blue-600 font-semibold mb-4">President</p>
              <p className="text-gray-600 text-sm leading-relaxed">
                Postdoctoral Fellow in Molecular Immunology at Stanford, has 15+ years in IVD kit development and in drug discovery. Worked as senior scientist at Merck, J&J, UPenn, and Abbott.
              </p>
            </div>
            
            <div className="bg-white rounded-2xl p-8 text-center shadow-lg">
              <Image 
                          src="/images/IMG-74 (1).png"   // <-- your image in public/images
                          alt="Microscope Icon"
                          width={128} 
                          height={128} 
                          className="mx-auto mb-4 rounded-full"
                        />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Samarjit Das, Ph.D</h3>
              <p className="text-blue-600 font-semibold mb-4">Vice president, R&D</p>
              <p className="text-gray-600 text-sm leading-relaxed">
                Assistant professor at Johns hopkins and 10+ years in EVs and bioprocessing, developed patented RNA-based diagnostics for heart disease, diabetes, and COVID-19.
              </p>
            </div>
            
            <div className="bg-white rounded-2xl p-8 text-center shadow-lg">
               <Image 
                          src="/images/IMG-74 (2).png"   // <-- your image in public/images
                          alt="Microscope Icon"
                          width={128} 
                          height={128} 
                          className="mx-auto mb-4 rounded-full"
                        />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Sarvesh Adda, Ph.D</h3>
              <p className="text-blue-600 font-semibold mb-4">Director of Medical Affairs & Also Board of Director for Wahsington Health</p>
              <p className="text-gray-600 text-sm leading-relaxed">
                Assistant professor at Johns hopkins and 10+ years in EVs and bioprocessing, developed patented RNA-based diagnostics for heart disease, diabetes, and COVID-19.
              </p>
            </div>
            
            <div className="bg-white rounded-2xl p-8 text-center shadow-lg">
              <Image 
                          src="/images/IMG-74 (3).png"   // <-- your image in public/images
                          alt="Microscope Icon"
                          width={128} 
                          height={128} 
                          className="mx-auto mb-4 rounded-full"
                        />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Sree Krishna, Ph.D</h3>
              <p className="text-blue-600 font-semibold mb-4">Director of Computational Biology and Bioinformatics</p>
              <p className="text-gray-600 text-sm leading-relaxed">
                Director of Computational Biology with 16 years’ experience in Bioinformatics, ML, AI, and Deep Learning, developing biomedical applications and solutions.
              </p>
            </div>
            
            <div className="bg-white rounded-2xl p-8 text-center shadow-lg">
              <Image 
                          src="/images/IMG-74 (4).png"   // <-- your image in public/images
                          alt="Microscope Icon"
                          width={128} 
                          height={128} 
                          className="mx-auto mb-4 rounded-full"
                        />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Iannis Adamopoulos, Ph.D</h3>
              <p className="text-blue-600 font-semibold mb-4">Consultant</p>
              <p className="text-gray-600 text-sm leading-relaxed">
                Postdoctoral Fellow in Molecular Immunology at Stanford, has 15+ years in IVD kit development and in drug discovery. Worked as senior scientist at Merck, J&J, UPenn, and Abbott.
              </p>
            </div>
            
            
          </div>
        </div>
      </section>

     

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Our Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Guiding principles that drive our commitment to excellence
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="ri-lightbulb-line text-2xl text-blue-600"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Innovation</h3>
              <p className="text-gray-600 leading-relaxed">
                Continuous pursuit of breakthrough technologies that push the boundaries of what's possible in exosome therapeutics.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="ri-shield-check-line text-2xl text-green-600"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Quality</h3>
              <p className="text-gray-600 leading-relaxed">
                Uncompromising commitment to the highest standards of product quality, safety, and regulatory compliance.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="ri-team-line text-2xl text-purple-600"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Collaboration</h3>
              <p className="text-gray-600 leading-relaxed">
                Building strong partnerships with researchers, clinicians, and industry leaders to accelerate therapeutic development.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}