# MUT Shuttle Bus System - Oracle Database Setup Guide
(สำหรับนำไปใช้กับ Oracle SQL Developer และ Node.js Server)

โปรเจกต์นี้ได้รับการจัดโครงสร้างตามสถาปัตยกรรม **Client-Server Architecture** ตรงตามรูปตัวอย่าง:

```text
server/
├── db.js                  # Oracle Database connection (oracledb)
├── server.js              # REST API (Express, port 5000)
├── schema.sql             # Creates 13 tables + seed data
├── queries_and_reports.sql
└── .env.example           # Template for DB credentials (copy to .env)
```

---

## 1. วิธีติดตั้งและเปิดฐานข้อมูลใน Oracle SQL Developer

1. เปิด **Oracle SQL Developer**
2. คลิกปุ่ม **+** เพื่อสร้าง New Connection:
   - **Name:** `MUT_SHUTTLE_DB`
   - **Username:** `SYSTEM` (หรือ user ที่สร้างไว้)
   - **Password:** รหัสผ่านที่คุณตั้งไว้
   - **Hostname:** `localhost`
   - **Port:** `1521`
   - **SID:** `xe` (หรือ Service Name เช่น `xepdb1`)
3. กด **Connect**
4. เปิด **SQL Worksheet** (กด `Alt + F10`)
5. นำคำสั่งจากไฟล์สคริปต์ SQL ที่ระบุด้านล่างไปวาง แล้วกด **F5 (Run Script)**

---

## 2. ตารางในระบบ (Schema Summary)

- **`rbac_permissions`**: สิทธิ์การเข้าถึงเมนูต่างๆ ของแต่ละบทบาท (admin, driver, user)
- **`app_users`**: ข้อมูลผู้ใช้บริการ (นักศึกษา / อาจารย์)
- **`employees`**: ข้อมูลพนักงาน (ผู้ดูแลระบบ / คนขับรถ / ทะเบียนรถ)
- **`bus_routes`**: เส้นทางเดินรถ (สาย A มีนบุรี, สาย B ลาดกระบัง, สาย C หอนอก)
- **`trips`**: ตารางรอบรถวิ่งประจำวัน เวลาออก และคนขับประจำรอบ
- **`bookings`**: ข้อมูลการจองตั๋ว ที่นั่ง และสถานะการขึ้นรถ (Boarded / No-Show)
