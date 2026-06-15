'use client';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Header() {
  const router = useRouter();

  return (
    <header className="bg-white w-full h-16 px-28 py-4 flex flex-col md:flex-row justify-between items-center  gap-4 ">
      <Link href="/" className="relative flex-shrink-0 block hover:opacity-90 transition cursor-pointer">
        <Image 
          src="/psu-logo.svg" 
          alt="PSU Logo"
          width={155}          
          height={40}         
        />
      </Link>

      {/* ฝั่งขวา: รายชื่อบริการบนหัวเว็บ */}
      <nav className="flex flex-wrap gap-5 text-xs md:text-sm font-semibold text-slate-600">
        <span className="hover:text-blue-800 cursor-pointer transition">บริการ Find Fulltext 4U</span>
        <span className="hover:text-blue-800 cursor-pointer transition">บริการตรวจการคัดลอกผลงาน (iThenticate)</span>
        <span className="hover:text-blue-800 cursor-pointer transition">บริการนำส่งหนังสือ (Book Delivery)</span>
      </nav>
    </header>
  );
}