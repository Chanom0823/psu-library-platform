'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Search } from 'lucide-react';

export default function SearchBar({ 
  searchQuery, 
  setSearchQuery, 
  selectedService, 
  setSelectedService, 
  serviceTypes, 
  onSearch 
}) {
  const router = useRouter();
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // ใช้ String() ครอบเพื่อป้องกันบั๊กประเภทข้อมูล (Number vs String) ทำให้แสดงชื่อปุ่มได้ถูกต้อง
  const currentServiceName = serviceTypes.find(t => String(t.id) === String(selectedService))?.name || 'ตัวกรอง';

  return (
    <section className="max-w-7xl mx-auto px-4 md:px-28 -mt-8 relative z-20">
      <div className="flex flex-col md:flex-row items-center gap-4">
        
        {/* กล่องค้นหาและตัวกรองรวมร่าง */}
        <div className="flex-1 h-12 bg-white rounded-xl shadow-md border border-slate-200 flex items-center p-1 pl-4 w-full">
          
          {/* ดรอปดาวน์เลือกกรองเฉพาะ "ประเภทบริการ" */}
          <div className="relative flex-shrink-0 w-auto">
            <button 
              type="button"
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="flex items-center gap-2 text-slate-700 text-sm font-bold hover:text-slate-900 px-2 py-1 min-w-[90px] justify-between transition active:scale-95 select-none"
            >
              <span className="truncate max-w-[150px]">{currentServiceName}</span>
              <Image src="/down.svg" alt="Down Icon" width={14} height={14} className={`transition-transform duration-200 ${isFilterOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* รายการตัวเลือกประเภทบริการ */}
            {isFilterOpen && (
              <div className="absolute left-0 mt-3 w-72 bg-white border border-slate-200 rounded-xl shadow-lg py-2 z-30 animate-in fade-in slide-in-from-top-1 duration-150">
                <button 
                  type="button"
                  onClick={() => { setSelectedService(''); setIsFilterOpen(false); }}
                  className={`w-full text-left px-4 py-2.5 text-sm hover:bg-slate-50 transition ${!selectedService || selectedService === '' ? 'text-blue-600 font-bold bg-blue-50/40' : 'text-slate-700 font-medium'}`}
                >
                  บริการทั้งหมด
                </button>
                
                {serviceTypes.map(type => (
                  <button
                    key={type.id}
                    type="button"
                    // คลิกปุ๊บจะวิ่งไปเรียก handleServiceChange ใน page.jsx เพื่อรีเซ็ตหน้า 1 ทันที
                    onClick={() => { setSelectedService(type.id); setIsFilterOpen(false); }}
                    // ปรับให้เช็กไฮไลต์สีฟ้าแยกประเภทได้ถูกต้องแม่นยำ
                    className={`w-full text-left px-4 py-2.5 text-sm hover:bg-slate-50 transition ${String(selectedService) === String(type.id) ? 'text-blue-600 font-bold bg-blue-50/40' : 'text-slate-700 font-medium'}`}
                  >
                    {type.name}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* เส้นแบ่งแนวตั้งกลางกล่อง */}
          <div className="h-6 w-[1px] bg-slate-200 mx-3" />

          {/* [2] ช่องพิมพ์ค้นหาข้อความชื่อผู้จัดทำ (รันฟังก์ชันเมื่อกด Enter) */}
          <form onSubmit={onSearch} className="flex-1 flex items-center h-full">
            <Search className="w-5 h-5 text-slate-400 mr-2 flex-shrink-0" />
            <input
              type="text"
              placeholder="ค้นหาชื่อ-สกุลผู้ขอใช้บริการ..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-full text-sm bg-transparent border-none outline-none text-slate-800 placeholder-slate-400 font-medium pr-4"
            />
          </form>
        </div>
        
        {/* [3] ปุ่มเพิ่มคำขอแยกฝั่งขวา */}
        <button
          type="button"
          onClick={() => router.push('/requests/create')}
          className="w-full md:w-auto bg-[#193C6C] hover:bg-[#15325a] text-white font-bold text-sm px-6 h-12 rounded-xl flex items-center justify-center gap-2 shadow-md transition-all active:scale-95 whitespace-nowrap flex-shrink-0"
        >
          <Image src="/plus.svg" alt="Plus Icon" width={20} height={20} />
          <span>เพิ่มคำขอ</span>
        </button>

      </div>
    </section>
  );
}