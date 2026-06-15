'use client';

import Image from 'next/image';

export default function SuccessModal({ isOpen, onClose, message = 'บันทึกข้อมูลสำเร็จ' }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 animate-in fade-in duration-200">
      
      <div className="bg-white rounded-[2rem] shadow-2xl p-8 max-w-sm w-full mx-4 text-center transform scale-100 animate-in zoom-in-95 duration-200">
        
        <div className="flex justify-center mb-4">
          <div className="p-4 rounded-full bg-emerald-50 text-emerald-600">
            <Image src="/check.png" alt="Check" width={56} height={56} />
          </div>
        </div>


        <h3 className="text-2xl font-bold text-slate-800 mb-2">
          บันทึกสำเร็จ
        </h3>
        <p className="text-slate-600 text-sm md:text-base font-medium mb-6">
          {message}
        </p>

        <button
          type="button"
          onClick={onClose}
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm py-2.5 rounded-xl shadow-md transition-all active:scale-95"
        >
          ตกลง
        </button>

      </div>
    </div>
  );
}