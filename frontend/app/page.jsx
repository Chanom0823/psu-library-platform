'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Header from '../components/header';
import Banner from '../components/banner';
import SearchBar from '../components/searchbar';
import RequestTable from '../components/requesttable';
import Pagination from '../components/pagination';

export default function Home() {
  //ใส่ URL สำรองเป็น http://localhost:5000 ตรงๆ เพื่อป้องกันค่าว่าง
  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
  
  const router = useRouter();

  // --- States สำหรับข้อมูลและระบบแบ่งหน้า ---
  const [requests, setRequests] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [loading, setLoading] = useState(true);

  // --- States สำหรับระบบค้นหาและตัวกรองประเภท ---
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedService, setSelectedService] = useState('');
  
  // ชุดข้อมูลประเภทบริการแบบ Static สอดคล้องกับหน้าฟอร์ม
  const serviceTypes = [
    { id: 1, name: 'บริการ Find Fulltext 4U' },
    { id: 2, name: 'บริการตรวจการคัดลอกผลงาน' },
    { id: 3, name: 'บริการนำส่งหนังสือ' }
  ];

  // ปรับให้ฟังก์ชันรับค่า Target ได้ เพื่อป้องกัน State ดีเลย์ตอนกดส่งฟอร์ม
  const fetchRequests = async (pageTarget = currentPage, searchTarget = searchQuery, serviceTarget = selectedService) => {
    setLoading(true);
    try {
      // ดึงข้อมูลผ่านพอร์ต 5000 โดยใช้ค่าพารามิเตอร์ที่ส่งมาล่าสุด
      const res = await fetch(`${API_URL}/api/requests?page=${pageTarget}&search=${searchTarget}&serviceTypeId=${serviceTarget}`);
      const result = await res.json();
      
      setRequests(result.data || []);
      setTotalPages(result.totalPages || 1);
      setTotalItems(result.totalItems || 0);
    } catch (error) {
      console.error('เกิดข้อผิดพลาดในการดึงข้อมูล:', error);
    } finally {
      setLoading(false);
    }
  };

  // ดึงข้อมูลซ้ำเมื่อมีการกดเปลี่ยนเลขหน้า หรือกดเปลี่ยนหมวดดรอปดาวน์
  // ล็อกไม่ให้มี searchQuery อยู่ในนี้ (ทำให้พิมพ์ข้อความแล้วจะไม่ค้นหาออโต้จนกว่าจะกด Enter)
  useEffect(() => {
    fetchRequests(currentPage, searchQuery, selectedService);
  }, [currentPage, selectedService]);

  // บังคับส่งเลขหน้า 1 และคำค้นหาปัจจุบันดิ่งไปที่หลังบ้านทันทีเมื่อกด Enter
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setCurrentPage(1); 
    fetchRequests(1, searchQuery, selectedService); // ทำงานทันทีโดยไม่สนดีเลย์ของสถานะ React
  };

  // ฟังก์ชันตัวกรองดร็อปดาวน์ เพื่อให้เวลาเปลี่ยนฟิลเตอร์แล้วเลขหน้าจะเด้งกลับไปหน้า 1 เสมอ
  const handleServiceChange = (typeId) => {
    setSelectedService(typeId);
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      
      <Header />
      <Banner />

      <SearchBar 
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedService={selectedService}
        setSelectedService={handleServiceChange} 
        serviceTypes={serviceTypes}
        onSearch={handleSearchSubmit}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-6 md:mt-8 pb-12">
        <RequestTable 
          requests={requests}
          loading={loading}
          currentPage={currentPage}
        />
        
        {!loading && (
          <Pagination 
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={totalItems}
            setCurrentPage={setCurrentPage}
          />
        )}
      </section>
    </div>
  );
}