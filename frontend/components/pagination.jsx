'use client';
import Image from 'next/image';

export default function Pagination({ currentPage, totalPages, totalItems, setCurrentPage }) {

  return (
    <div className="py-4 flex flex-col sm:flex-row items-center justify-between gap-4 w-full">
      
      {/* 🔹 ฝั่งซ้าย: ข้อความแสดงช่วงลำดับสีน้ำเงินเข้มตามภาพ */}
      <p className="text-sm font-bold text-[#193C6C]">
        แสดง {(currentPage - 1) * 10 + 1}-{Math.min(currentPage * 10, totalItems)} จาก {totalItems} รายการ
      </p>
      
      {/* 🔹 ฝั่งขวา: ปุ่มกดสไตล์วงกลมขอบบาง */}
      <div className="flex items-center gap-2">
        
        {/* ปุ่มไปหน้าแรกสุด << */}
        <button 
          onClick={() => setCurrentPage(1)} 
          disabled={currentPage === 1} 
          className="w-8 h-8 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-500 hover:bg-slate-50 disabled:opacity-30 disabled:hover:bg-transparent transition shadow-sm"
        >
          <Image src="/First.svg" alt="First Page" width={14} height={14} />
        </button>
        
        {/* ปุ่มย้อนหลังหนึ่งหน้า < */}
        <button 
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))} 
          disabled={currentPage === 1} 
          className="w-8 h-8 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-500 hover:bg-slate-50 disabled:opacity-30 disabled:hover:bg-transparent transition shadow-sm"
        >
          <Image src="/Prev.svg" alt="Previous Page" width={14} height={14} />
        </button>

        {/* ปุ่มตัวเลขและจุดไข่ปลา */}
        {Array.from({ length: totalPages }, (_, i) => i + 1)
          .filter(p => p === 1 || p === totalPages || Math.abs(p - currentPage) <= 1)
          .map((page, idx, arr) => {
            const showDots = idx > 0 && page - arr[idx - 1] > 1;
            return (
              <div key={page} className="flex items-center gap-2">
                {/* จุดไข่ปลาแบบไม่มีเส้นขอบตามรูปภาพ */}
                {showDots && <span className="text-slate-400 px-1 font-bold text-sm">...</span>}
                
                <button 
                  onClick={() => setCurrentPage(page)} 
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition shadow-sm ${
                    currentPage === page 
                      ? 'bg-[#193C6C] text-white' // สีกล่องทึบตอนใช้งานอยู่
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50' // กล่องขอบบางตอนปกติ
                  }`}
                >
                  {page}
                </button>
              </div>
            );
          })}

        {/* ปุ่มถัดไปหนึ่งหน้า > */}
        <button 
          onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))} 
          disabled={currentPage === totalPages} 
          className="w-8 h-8 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-500 hover:bg-slate-50 disabled:opacity-30 disabled:hover:bg-transparent transition shadow-sm"
        >
          <Image src="/Next.svg" alt="Next Page" width={14} height={14} />
        </button>
        
        {/* ปุ่มไปหน้าสุดท้ายสุด >> */}
        <button 
          onClick={() => setCurrentPage(totalPages)} 
          disabled={currentPage === totalPages} 
          className="w-8 h-8 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-500 hover:bg-slate-50 disabled:opacity-30 disabled:hover:bg-transparent transition shadow-sm"
        >
            <Image src="/Last.svg" alt="Last Page" width={14} height={14} />
        </button>

      </div>
    </div>
  );
}