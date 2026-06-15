'use client';

import Header from '@/components/header';
import HeroBanner from '@/components/banner';
import RequestForm from '@/components/requestform'; 

export default function CreateRequest() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      
      <Header />
      
      <HeroBanner />

      <main className="max-w-5xl mx-auto px-4 -mt-16 relative z-20 pb-16">
        <RequestForm />
      </main>

    </div>
  );
}