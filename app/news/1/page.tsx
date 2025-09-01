'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';

export default function News1(){
  return(
      <div className="min-h-screen relative">
      <Link href="/news" className= "text-blue-600 hover:text-blue-700 font-medium absolute top-8 left-8 z-50 ">
              Back to News
            </Link>
      </div>
  )
}