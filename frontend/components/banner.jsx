'use client';

import Image from 'next/image';

export default function HeroBanner() {
  return (
    <section className="relative h-64 w-full bg-slate-900 overflow-hidden flex items-center justify-center shadow-inner">
      
      <Image 
        src="/banner.png" 
        alt="PSU Library Background"
        fill // บังคับให้ขยายเต็มกล่อง
        priority // สั่งให้เบราว์เซอร์โหลดรูปนี้ก่อนเพื่อนเพราะเป็นแบนเนอร์หลักบนหน้าจอ
        sizes="100vw"
      />

      <div className="relative z-10 text-center px-4">
        <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-wide drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]">
          PSU Library Service Hub
        </h1>
      </div>

    </section>
  );
}