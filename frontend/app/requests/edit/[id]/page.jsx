'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';

import Header from '@/components/header';
import HeroBanner from '@/components/banner';
import InputField from '@/components/inputfield';
import SelectField from '@/components/selectfield';
import { Save, Undo2 } from 'lucide-react';
import SuccessModal from '@/components/successmodel'; 

export default function EditRequest() {
  const url = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
  const router = useRouter();
  const params = useParams();
  const { id } = params;

  const serviceTypes = [
    { id: 1, name: 'บริการ Find Fulltext 4U' },
    { id: 2, name: 'บริการตรวจการคัดลอกผลงาน' },
    { id: 3, name: 'บริการนำส่งหนังสือ' }
  ];

  const [formData, setFormData] = useState({
    requester_name: '',
    requester_email: '',
    title: '',
    service_type_id: '',
    description: '',
  });
  
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState({
    requester_name: '',
    requester_email: '',
    title: '',
    service_type_id: '',
    description: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);

  // ดึงข้อมูลเก่ามาใส่ฟอร์ม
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
        alert('ดึงข้อมูลเก่ามาแสดงล้มเหลว');
        router.push('/');
      });
  }, [id, url, router]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // ล้าง error เมื่อมีการพิมพ์
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  // ตรวจสอบความถูกต้องของอีเมล
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      setErrors((prev) => ({ ...prev, requester_email: '* กรุณากรอกอีเมล' }));
      return false;
    }
    if (!emailRegex.test(email)) {
      setErrors((prev) => ({ ...prev, requester_email: '* กรุณากรอกอีเมลให้ถูกต้อง' }));
      return false;
    }
    return true;
  };

  // ตรวจสอบข้อมูลทั้งหมดก่อนส่ง
  const validateForm = () => {
    const newErrors = {};
    let isValid = true;

    if (!formData.requester_name.trim()) {
      newErrors.requester_name = '* กรุณากรอกชื่อ';
      isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.requester_email.trim()) {
      newErrors.requester_email = '* กรุณากรอกอีเมล';
      isValid = false;
    } else if (!emailRegex.test(formData.requester_email)) {
      newErrors.requester_email = '* กรุณากรอกอีเมลให้ถูกต้อง';
      isValid = false;
    }

    if (!formData.title.trim()) {
      newErrors.title = '* กรุณากรอกหัวข้อ';
      isValid = false;
    }

    if (!formData.service_type_id) {
      newErrors.service_type_id = '* กรุณาเลือกประเภทบริการ';
      isValid = false;
    }

    if (!formData.description.trim()) {
      newErrors.description = '* กรุณากรอกรายละเอียด';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  // ฟังก์ชันจัดการส่งข้อมูลอัปเดต 
  const handleUpdateSubmit = async (e) => {
    e.preventDefault(); // ป้องกันหน้าเว็บรีเฟรช

    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      const res = await fetch(`${url}/api/requests/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: formData.title,
          description: formData.description,
          requester_name: formData.requester_name,
          requester_email: formData.requester_email,
          service_type_id: parseInt(formData.service_type_id),
        }),
      });

      if (res.ok) {
        setIsSuccessModalOpen(true); 
      } else {
        const result = await res.json();
        alert(result.error || 'เกิดข้อผิดพลาดในการอัปเดตข้อมูล');
      }
    } catch (error) {
      console.error('เชื่อมต่อหลังบ้านล้มเหลว:', error);
      alert('ไม่สามารถติดต่อเซิร์ฟเวอร์หลังบ้านได้ในขณะนี้');
    } finally {
      setIsSubmitting(false);
    }
  };


  const handleCloseSuccess = () => {
    setIsSuccessModalOpen(false);       // สั่งปิดหน้าต่างโมดอลลงไป
    router.push(`/requests/read/${id}`); // กลับไปยังหน้าเปิดอ่านข้อมูล (Read) ทันทีตามต้องการ
    router.refresh();                    // สั่งอัปเดตรีเฟรชฐานข้อมูลชุดล่าสุดบนหน้าจอ
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <Header />
      <HeroBanner />

      <main className="max-w-5xl mx-auto px-4 -mt-16 relative z-20 pb-16">
        <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8 md:p-10">
          
          {!loading && (
            <form onSubmit={handleUpdateSubmit} className="space-y-6">
              
              {/* ส่วนกรอกข้อมูล ชื่อ อีเมล หัวข้อ ประเภท รายละเอียด */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <InputField 
                  label="ชื่อ" 
                  name="requester_name" 
                  value={formData.requester_name} 
                  onChange={handleChange} 
                  error={errors.requester_name}
                  required 
                />
                <InputField 
                  label="อีเมล" 
                  name="requester_email" 
                  value={formData.requester_email} 
                  onChange={handleChange} 
                  onBlur={() => validateEmail(formData.requester_email)}
                  error={errors.requester_email} 
                  required 
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <InputField 
                  label="หัวข้อ" 
                  name="title" 
                  value={formData.title} 
                  onChange={handleChange} 
                  error={errors.title}
                  required 
                />
                <SelectField 
                  label="ประเภท" 
                  name="service_type_id" 
                  value={formData.service_type_id} 
                  onChange={handleChange} 
                  options={serviceTypes} 
                  error={errors.service_type_id}
                  required 
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-800 mb-1.5">
                  รายละเอียด <span className="text-red-500">*</span>
                </label>
                <textarea 
                  name="description" 
                  value={formData.description} 
                  onChange={handleChange} 
                  rows="4" 
                  className={`w-full px-4  py-2.5 text-sm border rounded-lg focus:outline-none focus:ring-2 transition placeholder-slate-400 font-medium resize-none text-slate-800 ${
                    errors.description
                      ? 'border-red-400 focus:ring-red-500/10 focus:border-red-500 bg-red-50/20 text-red-900'
                      : 'border-slate-200  focus:ring-blue-500/20 focus:border-blue-500 text-slate-800'
                  }`}
                />
                {errors.description && (
                  <p className="text-xs text-red-500 mt-1.5 font-semibold pl-1 animate-in fade-in duration-100">
                    {errors.description}
                  </p>
                )}
              </div>

              {/* ส่วนแผงปุ่มกดควบคุมท้ายฟอร์ม */}
              <div className="flex items-center justify-end pt-2 gap-4">
                
                {/* ปุ่มบันทึก (สีเขียวมรกตไม่แสบตา) */}
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-6 py-2.5 rounded-lg shadow-md transition-all active:scale-95 w-auto disabled:opacity-50"
                >
                  <Save className="w-5 h-5 " />
                  {isSubmitting ? 'กำลังบันทึก...' : 'บันทึก'}
                </button>

                {/* ปุ่มยกเลิก (สีเทาสบายตา) */}
                <button
                  type="button"
                  onClick={() => router.back()} 
                  className="inline-flex items-center gap-2 bg-slate-400 hover:bg-slate-500 text-white font-bold text-sm px-6 py-2.5 rounded-lg shadow-md transition-all active:scale-95 w-auto"
                >
                  <Undo2 className="w-5 h-5 " />
                  ยกเลิก
                </button>

              </div>

            </form>
          )}

        </div>
      </main>

      <SuccessModal 
        isOpen={isSuccessModalOpen} 
        onClose={handleCloseSuccess} 
        message="อัปเดตข้อมูลคำขอรับบริการเรียบร้อยแล้ว!" 
      />
    </div>
  );
}