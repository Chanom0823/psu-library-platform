'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';

import Header from '@/components/header';
import HeroBanner from '@/components/banner';
import InputField from '@/components/inputfield';
import SelectField from '@/components/selectfield';
import DeleteModal from '@/components/deletemodel';
import { Trash2 , Pen } from 'lucide-react';

export default function ViewRequest() {
  
  const url = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
  const router = useRouter();
  const params = useParams();
  const { id } = params; // ดึง ID จาก URL อัตโนมัติ

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const serviceTypes = [
    { id: 1, name: 'บริการ Find Fulltext 4U' },
    { id: 2, name: 'บริการตรวจการคัดลอกผลงาน' },
    { id: 3, name: 'บริการนำส่งหนังสือ' }
  ];

  // --- States เก็บข้อมูล ---
  const [formData, setFormData] = useState({
    requester_name: '',
    requester_email: '',
    title: '',
    service_type_id: '',
    description: '',
  });
  const [loading, setLoading] = useState(true);

  // ดึงข้อมูลเก่าจากหลังบ้านมาโชว์ในฟอร์ม
  useEffect(() => {
    if (!id) return;
    fetch(`${url}/api/requests/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error('ไม่พบข้อมูลคำขอนี้');
        return res.json();
      })
      .then((data) => {
        setFormData({
          requester_name: data.requester_name,
          requester_email: data.requester_email,
          title: data.title,
          service_type_id: String(data.service_type_id),
          description: data.description,
        });
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        alert('ไม่สามารถดึงข้อมูลรายละเอียดได้');
        router.push('/');
      });
  }, [id, url, router]);

    const handleConfirmDelete = async () => {
    setIsDeleteOpen(false); // ปิดป๊อปอัพลงไปก่อน
    try {
      const res = await fetch(`${url}/api/requests/${id}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        alert('ลบรายการคำขอสำเร็จเรียบร้อยแล้ว!');
        router.push('/');
        router.refresh();
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <Header />
      <HeroBanner />

      <main className="max-w-5xl mx-auto px-4 -mt-16 relative z-20 pb-16">
        <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8 md:p-10">
          
          {loading ? (
            <div className="p-12 text-center text-slate-400 text-sm font-medium">
              กำลังโหลดรายละเอียดคำขอ...
            </div>
          ) : (
            <div className="space-y-6">
              
              {/* ชื่อ และ อีเมล  */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <InputField 
                  label="ชื่อ" 
                  name="requester_name" 
                  value={formData.requester_name} 
                  disabled={true} 
                  required 
                />
                <InputField 
                  label="อีเมล" 
                  name="requester_email" 
                  value={formData.requester_email} 
                  disabled={true} 
                  required 
                />
              </div>

              {/* หัวข้อ และ ประเภท */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <InputField 
                  label="หัวข้อ" 
                  name="title" 
                  value={formData.title} 
                  disabled={true} 
                  required 
                />
                <SelectField 
                  label="ประเภท" 
                  name="service_type_id" 
                  value={formData.service_type_id} 
                  options={serviceTypes} 
                  disabled={true} 
                  required 
                />
              </div>

              {/* รายละเอียด */}
              <div>
                <label className="block text-sm font-bold text-slate-800 mb-1.5">รายละเอียด <p className="text-red-500 inline">*</p></label>
                <textarea 
                  name="description" 
                  value={formData.description} 
                  disabled={true} 
                  rows="4" 
                  className="w-full px-4 py-2.5 text-sm border border-slate-200 rounded-lg text-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed font-medium resize-none" 
                />
              </div>

             
              <div className="flex items-center justify-end pt-2 gap-4">
                <button
                  type="button"
                  onClick={() => setIsDeleteOpen(true)} // สั่งกางป๊อปอัพเมื่อกดคลิก
                  className="inline-flex items-center gap-2 bg-rose-500 hover:bg-rose-600 text-white font-bold text-sm px-6 py-2.5 rounded-lg shadow-md transition-all active:scale-95 w-auto"
                >
                  <Trash2 className="w-5 h-5 " />
                  ลบคำขอ
                </button>

                <button
                  type="button"
                  //เปลี่ยนหน้าดีดผู้ใช้ไปที่หน้าแก้ไขของ ID นี้ทันที
                  onClick={() => router.push(`/requests/edit/${id}`)}
                  className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm px-6 py-2.5 rounded-lg shadow-md transition-all active:scale-95 w-auto"
                >
                  <Pen className="w-5 h-5 " />
                  แก้ไข
                </button>
              </div>

            </div>
          )}

        </div>
      </main>
      <DeleteModal 
              isOpen={isDeleteOpen}
              onClose={() => setIsDeleteOpen(false)} // ถ้ากด "ยกเลิก" ให้หุบป๊อปอัพลงไป
              onConfirm={handleConfirmDelete}       // ถ้ากด "บันทึก" ให้รันฟังก์ชันยิง DELETE ลบดาต้าหลังบ้าน
            />
    </div>
  );
}