'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';

export default function News() {
  const newsArticles = [
    {
      id: 1,
      title: "Genefront Inc Announces $50M Series B Funding Round",
      excerpt: "Leading biotech company secures significant funding to accelerate exosome therapeutic development and expand manufacturing capabilities.",
      date: "March 15, 2024",
      category: "Funding",
      image: "https://readdy.ai/api/search-image?query=Biotech%20funding%20announcement%2C%20pharmaceutical%20investment%20news%2C%20professional%20business%20meeting%20with%20investors%2C%20modern%20corporate%20setting%20for%20series%20B%20funding%20round&width=400&height=250&seq=funding-news&orientation=landscape"
    },
    {
      id: 2,
      title: "FDA Grants Fast Track Designation for EXO-001 Therapy",
      excerpt: "Revolutionary hiPSC-derived exosome treatment receives FDA Fast Track status for cardiovascular disease applications.",
      date: "February 28, 2024",
      category: "Regulatory",
      image: "https://readdy.ai/api/search-image?query=FDA%20approval%20celebration%2C%20regulatory%20milestone%20for%20pharmaceutical%20company%2C%20medical%20breakthrough%20announcement%2C%20professional%20biotech%20regulatory%20success&width=400&height=250&seq=fda-news&orientation=landscape"
    },
    {
      id: 3,
      title: "Partnership with Mayo Clinic for Phase II Clinical Trials",
      excerpt: "Strategic collaboration established for advanced clinical testing of sustained-release exosome therapeutics in neurological disorders.",
      date: "February 10, 2024",
      category: "Partnership",
      image: "https://readdy.ai/api/search-image?query=Medical%20partnership%20handshake%2C%20clinical%20trial%20collaboration%20between%20biotech%20company%20and%20hospital%2C%20professional%20healthcare%20partnership%20announcement&width=400&height=250&seq=partnership-news&orientation=landscape"
    },
    {
      id: 4,
      title: "Breakthrough in Targeted Brain Delivery Published in Nature",
      excerpt: "Genefront researchers publish groundbreaking study on blood-brain barrier crossing exosomes with 95% targeting efficiency.",
      date: "January 22, 2024",
      category: "Research",
      image: "https://readdy.ai/api/search-image?query=Scientific%20research%20publication%20celebration%2C%20Nature%20journal%20breakthrough%2C%20biotech%20research%20team%20in%20laboratory%2C%20molecular%20brain%20research%20visualization&width=400&height=250&seq=research-news&orientation=landscape"
    },
    {
      id: 5,
      title: "New GMP Manufacturing Facility Opens in Boston",
      excerpt: "State-of-the-art 50,000 sq ft facility capable of producing clinical and commercial-scale exosome therapeutics now operational.",
      date: "December 18, 2023",
      category: "Manufacturing",
      image: "https://readdy.ai/api/search-image?query=Modern%20GMP%20pharmaceutical%20manufacturing%20facility%20opening%2C%20clean%20room%20bioprocessing%20equipment%2C%20industrial%20biotech%20production%20facility%20ribbon%20cutting%20ceremony&width=400&height=250&seq=facility-news&orientation=landscape"
    },
    {
      id: 6,
      title: "CEO Dr. Sarah Chen Named Biotech Executive of the Year",
      excerpt: "Industry recognition for leadership in advancing exosome therapeutics and building successful partnerships across the biotechnology sector.",
      date: "November 30, 2023",
      category: "Awards",
      image: "https://readdy.ai/api/search-image?query=Executive%20of%20the%20year%20award%20ceremony%2C%20biotech%20industry%20recognition%2C%20professional%20award%20presentation%20for%20pharmaceutical%20CEO%2C%20leadership%20achievement%20celebration&width=400&height=250&seq=award-news&orientation=landscape"
    }
  ];

  const categories = ["All", "Funding", "Regulatory", "Partnership", "Research", "Manufacturing", "Awards"];
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredArticles = selectedCategory === "All" 
    ? newsArticles 
    : newsArticles.filter(article => article.category === selectedCategory);

  return (
    <div className="min-h-screen">
      <Header theme="dark" /> 
      
      {/* Hero Section */}
      <section className="py-32 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
            News & Updates
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 leading-relaxed">
            Latest developments in exosome research and company milestones
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 whitespace-nowrap cursor-pointer ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* News Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredArticles.map((article) => (
              <article key={article.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="relative">
                  <img 
                    src={article.image}
                    alt={article.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                      {article.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="text-sm text-gray-500 mb-3">{article.date}</div>
                  <h2 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                    {article.title}
                  </h2>
                  <p className="text-gray-600 leading-relaxed mb-4 line-clamp-3">
                    {article.excerpt}
                  </p>
                  <Link 
                    href={`/news/${article.id}`}
                    className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium cursor-pointer"
                  >
                    Read More
                    <i className="ri-arrow-right-line ml-1"></i>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 sm:py-20 md:py-24 bg-gradient-to-r from-blue-600 to-blue-800">
  <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4 sm:mb-6">
      Stay Updated
    </h2>
    <p className="text-base sm:text-lg md:text-xl text-blue-100 mb-8 sm:mb-10 px-2 sm:px-0">
      Subscribe to our newsletter for the latest news and developments in exosome therapeutics
    </p>

    <form className="max-w-md mx-auto flex flex-col sm:flex-row gap-3 sm:gap-4">
      <input
        type="email"
        placeholder="Enter your email address"
        className="flex-1 px-4 sm:px-6 py-3 sm:py-4 rounded-full border-0 focus:ring-2 focus:ring-blue-300 text-gray-900 text-sm sm:text-base"
        required
      />
      <button
        type="submit"
        className="bg-white text-blue-600 px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors whitespace-nowrap text-sm sm:text-base"
      >
        Subscribe
      </button>
    </form>
  </div>
</section>


      <Footer />
    </div>
  );
}

function useState(initialValue: string) {
  const [value, setValue] = React.useState(initialValue);
  return [value, setValue] as const;
}

import React from 'react';