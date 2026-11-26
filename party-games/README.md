# เกมปาร์ตี้กับเพื่อน (หมาป่า + คำต้องห้าม)

เว็บเกมเล่นกับเพื่อนแบบออนไลน์ รันบน Cloudflare Workers ห้องเรียลไทม์ใช้ Durable Objects

## โครงสร้าง
- `public/` หน้าเกม (index.html, werewolf.html, taboo.html) และ `room.js` ตัวเชื่อมห้อง
- `src/worker.js` เซิร์ฟเวอร์ห้อง (WebSocket) หนึ่งรหัสห้องต่อหนึ่ง Durable Object
- `wrangler.jsonc` ไฟล์ตั้งค่า Cloudflare

## วิธี deploy ผ่าน GitHub (ไม่ต้องลงโปรแกรม)
1. GitHub → New repository → ตั้งชื่อ เช่น `party-games` → Create
2. กด "uploading an existing file" แล้วลากไฟล์ทั้งหมดในโฟลเดอร์นี้ (รวมโฟลเดอร์ public และ src) ไปวาง → Commit changes
3. Cloudflare Dashboard → Workers & Pages → Create → Import a repository → เชื่อม GitHub แล้วเลือก repo นี้
4. ชื่อโปรเจกต์ใช้ `party-games` (ต้องตรงกับ name ใน wrangler.jsonc) · Deploy command: `npx wrangler deploy` → Deploy
5. เสร็จแล้วจะได้ลิงก์ `https://party-games.<ชื่อของคุณ>.workers.dev`

แก้ไฟล์ใน GitHub เมื่อไหร่ Cloudflare จะ deploy ใหม่ให้อัตโนมัติ
