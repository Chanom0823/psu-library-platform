const express = require('express');
const cors = require('cors');
const pool = require('./db');

const app = express();
app.use(cors());
app.use(express.json()); // เปิดให้รับข้อมูลแบบ JSON จากหน้าบ้านได้

// ฟังก์ชันช่วยตรวจสอบรูปแบบอีเมล (Regex Validation)
const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// =======================================================
// API: แสดงรายการคำขอทั้งหมด (ระบบค้นหาชื่อ + ตัวกรองประเภท + แบ่งหน้า)
// =======================================================
app.get('/api/requests', async (req, res) => {
  try {
    // 1. กำหนดค่าเริ่มต้นของระบบแบ่งหน้า
    const page = parseInt(req.query.page) || 1;
    const limit = 10; // ล็อกครั้งละ 10 รายการ
    const offset = (page - 1) * limit;

    // รับค่าคัดกรองจากหน้าบ้าน (SearchBar ตัวใหม่ของคุณ)
    const { search, serviceTypeId } = req.query;

    // ตั้งค่าเงื่อนไขพื้นฐาน: ดึงข้อมูลเฉพาะกลุ่มที่ "ยังไม่ถูกลบ"
    let whereClauses = ['r.deleted_at IS NULL'];
    let queryParams = [];

    // ค้นหาเจาะจงไปที่คอลัมน์ชื่อผู้จัดทำ (requester_name)
    if (search && search.trim() !== '') {
      queryParams.push(`%${search.trim()}%`);
      whereClauses.push(`r.requester_name ILIKE $${queryParams.length}`);
    }

    // เลือกคัดกรองเฉพาะบางประเภทบริการ
    if (serviceTypeId && serviceTypeId.trim() !== '') {
      queryParams.push(parseInt(serviceTypeId));
      whereClauses.push(`r.service_type_id = $${queryParams.length}`);
    }

    // รวมร่างเงื่อนไข SQL WHERE
    const whereStatement = whereClauses.join(' AND ');

    // 2. คิวรีนับจำนวนรายการทั้งหมดที่ "ตรงกับเงื่อนไขตัวกรองปัจจุบัน" เพื่อเอาไปทำเศษหน้า Pagination
    const countQuery = `SELECT COUNT(*) FROM requests r WHERE ${whereStatement}`;
    const countResult = await pool.query(countQuery, queryParams);
    const totalItems = parseInt(countResult.rows[0].count);
    const totalPages = Math.ceil(totalItems / limit) || 1;

    // 3. แนบค่า limit และ offset พ่วงท้ายอาร์เรย์พารามิเตอร์ของ PostgreSQL
    queryParams.push(limit);
    const limitIndex = queryParams.length;
    queryParams.push(offset);
    const offsetIndex = queryParams.length;

    // 4. คิวรีดึงข้อมูลแถวจริงที่ผ่านการกรองเรียบร้อย
    const dataQuery = `
      SELECT r.id, r.title, r.requester_name, r.requester_email, r.created_at, s.name AS request_type
      FROM requests r
      INNER JOIN service_types s ON r.service_type_id = s.id
      WHERE ${whereStatement}
      ORDER BY r.id DESC
      LIMIT $${limitIndex} OFFSET $${offsetIndex}
    `;
    const requestsResult = await pool.query(dataQuery, queryParams);

    // ส่งชุดข้อมูลแมตช์กลับไปให้ Next.js แสดงผล
    res.json({
      currentPage: page,
      totalPages: totalPages,
      totalItems: totalItems,
      data: requestsResult.rows // ถ้าค้นหาชื่อใครแล้วไม่เจอ จะส่งอาเรย์ว่าง [] กลับไปให้หน้าบ้านขึ้นกล่องแจ้งเตือนทันที
    });

  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Server error' });
  }
});

// =======================================================
// API: เพิ่มรายการ Request ใหม่ (พร้อม Input Validation)
// =======================================================
app.post('/api/requests', async (req, res) => {
  try {
    const { title, description, requester_name, requester_email, service_type_id } = req.body;

    if (!title || !description || !requester_name || !requester_email || !service_type_id) {
      return res.status(400).json({ error: 'กรุณากรอกข้อมูลที่จำเป็นให้ครบถ้วน' });
    }
    if (!isValidEmail(requester_email)) {
      return res.status(400).json({ error: 'รูปแบบอีเมลไม่ถูกต้อง' });
    }

    const insertQuery = `
      INSERT INTO requests (title, description, requester_name, requester_email, service_type_id)
      VALUES ($1, $2, $3, $4, $5) RETURNING *
    `;
    const result = await pool.query(insertQuery, [title, description, requester_name, requester_email, service_type_id]);
    
    res.status(201).json({ message: 'บันทึกคำขอคำขอสำเร็จ', data: result.rows[0] });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Server error' });
  }
});

// =======================================================
// API: ดึงข้อมูลคำขอตัวเดี่ยวเพื่อไปแสดงค่าปัจจุบันในฟอร์มแก้ไข
// =======================================================
app.get('/api/requests/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const query = 'SELECT * FROM requests WHERE id = $1 AND deleted_at IS NULL';
    const result = await pool.query(query, [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'ไม่พบรายการคำขอนี้ หรืออาจถูกลบไปแล้ว' });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Server error' });
  }
});

// =======================================================
// API: แก้ไขข้อมูลรายการ Request
// =======================================================
app.put('/api/requests/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, requester_name, requester_email, service_type_id } = req.body;

    if (!title || !description || !requester_name || !requester_email || !service_type_id) {
      return res.status(400).json({ error: 'กรุณากรอกข้อมูลให้ครบถ้วน' });
    }
    if (!isValidEmail(requester_email)) {
      return res.status(400).json({ error: 'รูปแบบอีเมลไม่ถูกต้อง' });
    }

    const updateQuery = `
      UPDATE requests 
      SET title = $1, description = $2, requester_name = $3, requester_email = $4, service_type_id = $5
      WHERE id = $6 AND deleted_at IS NULL RETURNING *
    `;
    const result = await pool.query(updateQuery, [title, description, requester_name, requester_email, service_type_id, id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'ไม่สามารถแก้ไขได้ เนื่องจากไม่พบรายการ' });
    }

    res.json({ message: 'อัปเดตข้อมูลสำเร็จ', data: result.rows[0] });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Server error' });
  }
});

// =======================================================
// API: ลบรายการ Request แบบ Soft Delete
// =======================================================
app.delete('/api/requests/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const softDeleteQuery = `
      UPDATE requests 
      SET deleted_at = CURRENT_TIMESTAMP 
      WHERE id = $1 RETURNING *
    `;
    const result = await pool.query(softDeleteQuery, [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'ไม่พบรายการที่ต้องการลบ' });
    }

    res.json({ message: 'ลบรายการคำขอสำเร็จ (Soft Delete)' });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Server error' });
  }
});

app.get('/', (req, res) => {
  res.send('Hello World!');
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});