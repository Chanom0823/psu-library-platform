'use client';

import { useRouter } from 'next/navigation';
import { Eye } from 'lucide-react';


export default function RequestTable({ requests, loading, currentPage }) {
  const router = useRouter();

  return (
    <div className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden  ">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-sm">
          
          <thead>
            <tr className="bg-[#193C6C] text-white font-normal text-xs uppercase tracking-wider sticky top-0 z-10">
              <th className="p-4 w-20 text-center">ลำดับ</th>
              <th className="p-4 text-center">หัวข้อ</th>
              <th className="p-4 text-center">ประเภท</th>
              <th className="p-4 text-center">ชื่อ-สกุล</th>
              <th className="p-4 text-center">อีเมล</th>
              <th className="p-4 w-32 text-center">วันที่สร้าง</th>
              <th className="p-4 w-20 text-center">จัดการ</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-200 text-slate-700">
            
    
            {loading ? (
              <tr>
                <td colSpan={7} className="p-16 text-center text-slate-400 text-sm bg-white animate-pulse">
                  กำลังโหลดข้อมูลและเชื่อมต่อฐานข้อมูล...
                </td>
              </tr>
            ) : 
            

            requests.length === 0 ? (
              <tr>
                <td colSpan={7} className="p-16 text-center text-slate-400 text-sm bg-white">
                  ไม่พบรายการคำขอใช้บริการในระบบ
                </td>
              </tr>
            ) : (
              

              requests.map((item, index) => (
                <tr key={item.id} className="hover:bg-slate-50/70 transition font-medium">
                  <td className="p-4 text-center text-slate-500">
                    {(currentPage - 1) * 10 + (index + 1)}
                  </td>
                  <td className="p-4 text-slate-900 text-center">{item.title}</td>
                  <td className="p-4 text-slate-600 text-center">{item.request_type}</td>
                  <td className="p-4 text-center">{item.requester_name}</td>
                  <td className="p-4 text-center text-slate-500 font-mono text-xs">{item.requester_email}</td>
                  <td className="p-4 text-center text-slate-500 text-xs">
                    {new Date(item.created_at).toLocaleDateString('th-TH', {
                      day: '2-digit',
                      month: '2-digit',
                      year: '2-digit'
                    })}
                  </td>
                  <td className="p-4 text-center">
                    <button
                      onClick={() => router.push(`/requests/read/${item.id}`)}
                      className="w-7 h-7 rounded-full bg-[#193C6C] text-white flex items-center justify-center hover:bg-[#122744] transition shadow-sm mx-auto"
                      title="ดูรายละเอียด"
                    >
                      <Eye className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))
            )}

          </tbody>
        </table>
      </div>
    </div>
  );
}