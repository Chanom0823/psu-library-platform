'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import InputField from './inputfield';
import SelectField from './selectfield';
import { Save } from 'lucide-react';
import SuccessModal from './successmodel';

export default function RequestForm() {
  const url = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
  const router = useRouter();

  const serviceTypes = [
    { id: 1, name: 'บริการ Find Fulltext 4U' },
    { id: 2, name: 'บริการตรวจการคัดลอกผลงาน' },
    { id: 3, name: 'บริการนำส่งหนังสือ' }
  ];

  // --- State เก็บค่าจากช่องกรอกฟอร์ม ---
  const [formData, setFormData] = useState({
    requester_name: '',
    requester_email: '',
    title: '',
    service_type_id: '',
    description: '',
  });

  // --- States จัดการข้อมูลประเภทบริการและระบบเออร์เรอร์ ---
  const [errors, setErrors] = useState({
    requester_name: '',
    requester_email: '',
    title: '',
    service_type_id: '',
    description: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isReadOnly, setIsReadOnly] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);

  // ฟังก์ชันดักจับการเปลี่ยนแปลงค่าในช่อง Input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // ล้าง error ของฟิลด์นั้นๆ เมื่อมีการแก้ไข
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

  // ฟังก์ชันส่งข้อมูลเมื่อกดปุ่ม "บันทึก"
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      const res = await fetch(`${url}/api/requests`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setIsSuccessModalOpen(true); 
      } else {
        alert('เกิดข้อผิดพลาดในการบันทึกข้อมูล');
      }
    } catch (error) {
      console.error(error);
      alert('ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้');
    } finally {
      setIsSubmitting(false);
    }
  };


  const handleCloseSuccess = () => {
    setIsSuccessModalOpen(false); // ปิดหน้าต่างลงไปก่อน
    router.push('/');              // สลับกลับไปหน้าตารางรายการหลัก (หน้าแรก)
    router.refresh();             // รีเฟรชข้อมูลล่าสุด
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8 md:p-10">
      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* ชื่อ และ อีเมล */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <InputField
            label="ชื่อ"
            name="requester_name"
            value={formData.requester_name}
            onChange={handleChange}
            placeholder="กรอกชื่อ-นามสกุล"
            required={true}
            disabled={isReadOnly}
            error={errors.requester_name}
          />

          <InputField
            label="อีเมล"
            name="requester_email"
            value={formData.requester_email}
            onChange={handleChange}
            onBlur={() => validateEmail(formData.requester_email)}
            placeholder="example@psu.ac.th"
            error={errors.requester_email}
            required={true}
            disabled={isReadOnly}
          />
        </div>

        {/* หัวข้อ และ ประเภท */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <InputField
            label="หัวข้อ"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="ระบุหัวข้อคำขอ"
            required={true}
            disabled={isReadOnly}
            error={errors.title}
          />

          <SelectField
            label="ประเภท"
            name="service_type_id"
            value={formData.service_type_id}
            onChange={handleChange}
            options={serviceTypes}
            placeholder="-- เลือกประเภทบริการ --"
            required={true}
            disabled={isReadOnly}
            error={errors.service_type_id}
          />
        </div>

        {/* รายละเอียดเพิ่มเติม */}
        <div>
          <label className="block text-sm font-bold text-slate-800 mb-1.5">
            รายละเอียด <span className="text-red-500">*</span>
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="4"
            placeholder="กรอกรายละเอียดเพิ่มเติม..."
            disabled={isReadOnly}
            className={`w-full px-4 py-2.5 text-sm border rounded-lg focus:outline-none focus:ring-2 transition placeholder-slate-400 font-medium resize-none disabled:bg-slate-50 disabled:text-slate-500 disabled:cursor-not-allowed disabled:border-slate-200 ${
              errors.description
                ? 'border-red-400 focus:ring-red-500/10 focus:border-red-500 bg-red-50/20 text-red-900'
                : 'border-slate-200 focus:ring-blue-500/20 focus:border-blue-500 text-slate-800'
            }`}
          />
          {errors.description && (
            <p className="text-xs text-red-500 mt-1.5 font-semibold pl-1 animate-in fade-in duration-100">
              {errors.description}
            </p>
          )}
        </div>

        <div className="flex justify-end pt-2">
          <button 
            type="submit" 
            disabled={isSubmitting}
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-6 py-2.5 rounded-lg shadow-md transition-all active:scale-95 w-auto disabled:opacity-50"
          >
            <Save className="w-5 h-5" />
            {isSubmitting ? 'กำลังบันทึก...' : 'บันทึก'}
          </button>
        </div>

      </form>

      <SuccessModal 
        isOpen={isSuccessModalOpen} 
        onClose={handleCloseSuccess} 
        message="บันทึกคำขอรับบริการสำเร็จเรียบร้อยแล้ว!" 
      />
    </div>
  );
}