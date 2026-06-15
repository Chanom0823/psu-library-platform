'use client';
import Image from 'next/image';
export default function DeleteModal({ isOpen, onClose, onConfirm }) {
  // ถ้าไม่ได้สั่งให้เปิด (isOpen === false) จะไม่เรนเดอร์อะไรเลย
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 animate-in fade-in duration-200">
      
      <div className="bg-white rounded-[2rem] shadow-2xl p-8 max-w-sm w-full mx-4 text-center transform scale-100 animate-in zoom-in-95 duration-200">
        

        <div className="flex justify-center mb-4">
          <div 
            className="w-20 h-20 bg-[#ff637b] transition-colors"
            style={{
              maskImage: 'url(/garbage-bag.svg)',
              WebkitMaskImage: 'url(/garbage-bag.svg)',
              maskSize: 'contain',
              WebkitMaskSize: 'contain',
              maskRepeat: 'no-repeat',
              WebkitMaskRepeat: 'no-repeat'
            }}
          />
        </div>

        <h3 className="text-2xl font-bold text-slate-800 mb-2">
          ลบข้อมูล
        </h3>
        <p className="text-slate-600 text-sm md:text-base font-medium mb-6">
          ต้องการลบข้อมูลทั้งหมดหรือไม่
        </p>


        <div className="grid grid-cols-2 gap-4">
          <button
            type="button"
            onClick={onClose}
            className="bg-slate-400 hover:bg-slate-500 text-white font-bold text-sm py-2.5 rounded-xl shadow-md transition-all active:scale-95"
          >
            ยกเลิก
          </button>

          <button
            type="button"
            onClick={onConfirm}
            className="bg-rose-500 hover:bg-rose-600 text-white font-bold text-sm py-2.5 rounded-xl shadow-md transition-all active:scale-95"
          >
            ลบคำขอ
          </button>

        </div>

      </div>
    </div>
  );
}