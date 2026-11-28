const SiteUI = (() => {
  const translations = {
    "Home": "หน้าแรก",
    "About": "เกี่ยวกับฉัน",
    "Portfolio": "ผลงาน",
    "Contact": "ติดต่อ",
    "MarkDev. — React Full-Stack Developer": "MarkDev. — นักพัฒนาเว็บ Full-Stack ด้วย React",
    "SUT · DIGITAL TECH": "SUT · เทคโนโลยีดิจิทัล",
    "Mute sound": "ปิดเสียง",
    "Unmute sound": "เปิดเสียง",
    "Dark mode": "โหมดมืด",
    "Light mode": "โหมดสว่าง",
    "Switch to light mode": "เปลี่ยนเป็นโหมดสว่าง",
    "Switch to dark mode": "เปลี่ยนเป็นโหมดมืด",
    "Select language": "เลือกภาษา",
    "Switch language to English": "เปลี่ยนภาษาเป็นอังกฤษ",
    "Switch language to Thai": "เปลี่ยนภาษาเป็นไทย",
    "Open menu": "เปิดเมนู",
    "Close menu": "ปิดเมนู",
    "Mobile navigation": "เมนูนำทาง",
    "React • Web Developer | Web Application Developer": "นักพัฒนาเว็บด้วย React | นักพัฒนาเว็บแอปพลิเคชัน",
    "Available for Co-op Internship": "พร้อมรับสหกิจศึกษา",
    "Welcome to My Portfolio": "ยินดีต้อนรับสู่พอร์ตโฟลิโอของฉัน",
    "I build": "ฉันสร้าง",
    "Welcome to my portfolio": "ยินดีต้อนรับสู่พอร์ตโฟลิโอของฉัน",
    "I build interactive web experiences and turn ideas into real-world applications — from pixel-sharp interfaces to scalable back-ends that just work.": "ผมสร้างประสบการณ์เว็บแบบโต้ตอบและเปลี่ยนไอเดียให้เป็นแอปพลิเคชันที่ใช้งานได้จริง ตั้งแต่อินเทอร์เฟซที่ใส่ใจทุกรายละเอียดไปจนถึงระบบหลังบ้านที่รองรับการขยายตัว",
    "View Projects": "ดูผลงาน",
    "Contact Me": "ติดต่อฉัน",
    "View Resume / CV": "ดูประวัติย่อ / CV",
    "About Me": "เกี่ยวกับฉัน",
    "Projects Built": "โปรเจกต์ที่สร้าง",
    "Certificates & Achievements": "ประกาศนียบัตรและความสำเร็จ",
    "Co-op Ready": "พร้อมสำหรับสหกิจศึกษา",
    "Korawit Suttihtham (Mark)": "กรวิชญ์ สุทธิธรรม (มาร์ค)",
    "3rd-year Digital Technology · Suranaree University of Technology": "นักศึกษาชั้นปีที่ 3 สาขาเทคโนโลยีดิจิทัล · มหาวิทยาลัยเทคโนโลยีสุรนารี",
    "Web Developer | Web Application Developer": "นักพัฒนาเว็บ | นักพัฒนาเว็บแอปพลิเคชัน",
    "2024 – Present": "2024 – ปัจจุบัน",
    "I combine clean code, UI/UX design and modern web technologies to build intuitive, impactful web applications. My toolkit centers on React, Node.js, Tailwind CSS and Supabase — and I love shipping things people actually enjoy using.": "ผมนำโค้ดที่เป็นระเบียบ การออกแบบ UI/UX และเทคโนโลยีเว็บสมัยใหม่มาสร้างเว็บแอปที่ใช้งานง่ายและมีประโยชน์ โดยเน้น React, Node.js, Tailwind CSS และ Supabase และชอบสร้างผลงานที่ผู้ใช้สนุกกับการใช้งาน",
    "Education": "การศึกษา",
    "Suranaree University of Technology": "มหาวิทยาลัยเทคโนโลยีสุรนารี",
    "Nongkipittayakom School": "โรงเรียนหนองกี่พิทยาคม",
    "Activities": "กิจกรรม",
    "Digitech Hack the Research": "Digitech Hack the Research",
    "Next-Gen Project Leader": "ผู้นำโครงการ Next-Gen",
    "Selected by SEDA • 3-Day Hackathon": "ได้รับคัดเลือกโดย SEDA • แฮกกาธอน 3 วัน",
    "Leadership & Project Management Program": "โครงการพัฒนาภาวะผู้นำและการจัดการโครงการ",
    "Projects": "โปรเจกต์",
    "Certificates": "ประกาศนียบัตร",
    "Achievements": "ความสำเร็จ",
    "Tech Stack": "เทคโนโลยี",
    "Click to add certificate image": "คลิกเพื่อเพิ่มรูปประกาศนียบัตร",
    "Digitech Hack the Research 2026": "Digitech Hack the Research 2026",
    "Next-Gen Project Leader 2025": "ผู้นำโครงการ Next-Gen 2025",
    "Click to change logo": "คลิกเพื่อเปลี่ยนโลโก้",
    "Korawit Suttihtham profile photo": "รูปโปรไฟล์ของกรวิชญ์ สุทธิธรรม",
    "Suranaree University of Technology logo": "โลโก้มหาวิทยาลัยเทคโนโลยีสุรนารี",
    "Nongkipittayakom School logo": "โลโก้โรงเรียนหนองกี่พิทยาคม",
    "Frontend": "ส่วนหน้า",
    "Backend / DB": "ส่วนหลัง / ฐานข้อมูล",
    "Tools": "เครื่องมือ",
    "PROJECT PREVIEW": "ตัวอย่างโปรเจกต์",
    "Details": "รายละเอียด",
    "GitHub link unavailable": "ไม่มีลิงก์ GitHub",
    "GitHub repository link not available": "ไม่มีลิงก์ GitHub repository",
    "Selected by SEDA": "ได้รับคัดเลือกโดย SEDA",
    "A hackathon where our skill-assessment prototype was chosen for enterprise development.": "ผลงานต้นแบบด้านการประเมินทักษะจากแฮกกาธอนได้รับคัดเลือกโดย SEDA เพื่อต่อยอดสู่ภาคธุรกิจ",
    "Leadership program": "โครงการพัฒนาภาวะผู้นำ",
    "Led a team project and practiced planning, communication and delivery.": "นำทีมทำโปรเจกต์ พร้อมฝึกการวางแผน การสื่อสาร และการส่งมอบงาน",
    "GET IN TOUCH": "ติดต่อฉัน",
    "Contact & Community": "ติดต่อและชุมชน",
    "Have a project in mind or just want to say hello? I’d love to hear from you.": "มีไอเดียโปรเจกต์หรืออยากทักทายไหม? ติดต่อมาคุยกันได้เลย",
    "Send me a message": "ส่งข้อความถึงฉัน",
    "Name": "ชื่อ",
    "Email": "อีเมล",
    "Message": "ข้อความ",
    "Tell me a little about what you have in mind…": "เล่าไอเดียหรือสิ่งที่คุณกำลังมองหาให้ฉันฟังได้เลย…",
    "Send Message": "ส่งข้อความ",
    "Please complete all fields before sending.": "กรุณากรอกข้อมูลให้ครบทุกช่องก่อนส่ง",
    "Your email app should open with the message ready to send.": "แอปอีเมลจะเปิดพร้อมข้อความให้ตรวจสอบและส่ง",
    "Contact details": "ข้อมูลติดต่อ",
    "Let’s connect": "มาทำความรู้จักกัน",
    "The best way to reach me is by email. You can also find me on GitHub or give me a call.": "ติดต่อฉันได้สะดวกที่สุดทางอีเมล หรือพบกันได้บน GitHub และทางโทรศัพท์",
    "Open to new opportunities": "พร้อมรับโอกาสใหม่ ๆ",
    "Building modern web experiences with clean code and interactive UI": "สร้างประสบการณ์เว็บสมัยใหม่ด้วยโค้ดที่เป็นระเบียบและ UI ที่โต้ตอบได้",
    "Back to Top ↑": "กลับไปด้านบน ↑",
    "© 2026 Korawit Suttihtham. All rights reserved.": "© 2026 กรวิชญ์ สุทธิธรรม สงวนลิขสิทธิ์",
    "Back to portfolio": "กลับไปยังผลงาน",
    "Print / Save as PDF": "พิมพ์ / บันทึกเป็น PDF",
    "Resume / CV — Korawit Suttihtham": "ประวัติย่อ / CV — กรวิชญ์ สุทธิธรรม",
    "Resume and CV for Korawit Sutthitham": "ภาพประวัติย่อและ CV ของกรวิชญ์ สุทธิธรรม",
    "Project Details — MarkDev.": "รายละเอียดโปรเจกต์ — MarkDev.",
    "SmartPOS Platform — Project Details": "รายละเอียดโปรเจกต์ SmartPOS Platform",
    "AImatchSkills — Project Details": "รายละเอียดโปรเจกต์ AImatchSkills",
    "HealthyMe — Project Details": "รายละเอียดโปรเจกต์ HealthyMe",
    "Project Details": "รายละเอียดโปรเจกต์",
    "Breadcrumb": "เส้นทางนำทาง",
    "Project not found": "ไม่พบโปรเจกต์",
    "This project is unavailable.": "ไม่พบข้อมูลโปรเจกต์นี้",
    "Back to projects": "กลับไปยังผลงาน",
    "Key Features": "คุณสมบัติเด่น",
    "Technologies Used": "เทคโนโลยีที่ใช้",
    "GitHub repository link unavailable": "ไม่มีลิงก์ GitHub repository",
    "Open GitHub Repository": "เปิด GitHub Repository",
    "Sample UI · replace with your screenshots anytime": "ตัวอย่างหน้าจอ · เปลี่ยนเป็นภาพจริงได้ภายหลัง",
    "Store Dashboard": "แดชบอร์ดร้านค้า",
    "Point of Sale": "หน้าระบบขายหน้าร้าน",
    "Kitchen Display": "หน้าจอครัว",
    "Skills Overview": "ภาพรวมทักษะ",
    "Assessment Results": "ผลการประเมิน",
    "Talent Insights": "ข้อมูลเชิงลึกด้านทักษะ",
    "Wellness Dashboard": "แดชบอร์ดสุขภาพ",
    "Nutrition Planner": "วางแผนโภชนาการ",
    "Exercise Programs": "โปรแกรมออกกำลังกาย",
    "Previous preview": "ภาพก่อนหน้า",
    "Next preview": "ภาพถัดไป",
    "Play slideshow": "เล่นสไลด์",
    "Pause slideshow": "หยุดสไลด์",
    "Loading experience…": "กำลังโหลดประสบการณ์…",
    "Mark Developer": "นักพัฒนา Mark",
    "Web Developer / Web Application Developer": "นักพัฒนาเว็บ / นักพัฒนาเว็บแอปพลิเคชัน",
    "PROJECT DETAILS": "รายละเอียดโปรเจกต์",
    "WORKSPACE": "พื้นที่ทำงาน",
    "YOUR WORKSPACE": "พื้นที่ทำงานของคุณ",
    "This week  ▾": "สัปดาห์นี้  ▾",
    "A quick look at what's happening in your workspace": "ภาพรวมความเคลื่อนไหวในพื้นที่ทำงานของคุณ",
    "Last 8 days": "8 วันที่ผ่านมา",
    "Updated just now": "อัปเดตเมื่อสักครู่",
    "Today’s Sales": "ยอดขายวันนี้",
    "Sales performance": "ประสิทธิภาพยอดขาย",
    "Popular menu items": "เมนูยอดนิยม",
    "Orders by status": "ออเดอร์ตามสถานะ",
    "Recent orders": "ออเดอร์ล่าสุด",
    "Current order": "ออเดอร์ปัจจุบัน",
    "Kitchen queue": "คิวในครัว",
    "Profiles analyzed": "โปรไฟล์ที่วิเคราะห์",
    "Skills across the cohort": "ทักษะของผู้เรียนทั้งหมด",
    "Top skill areas": "ทักษะที่โดดเด่น",
    "Assessment progress": "ความคืบหน้าการประเมิน",
    "Your strengths": "จุดแข็งของคุณ",
    "Learning activity": "กิจกรรมการเรียนรู้",
    "Recommended paths": "เส้นทางที่แนะนำ",
    "Daily energy": "พลังงานวันนี้",
    "Weekly activity": "กิจกรรมประจำสัปดาห์",
    "Today's plan": "แผนวันนี้",
    "Nutrition balance": "สมดุลโภชนาการ",
    "Recent meals": "มื้อล่าสุด",
    "Workout consistency": "ความสม่ำเสมอในการออกกำลังกาย",
    "Suggested workouts": "ท่าออกกำลังกายที่แนะนำ",
    "Sales": "ยอดขาย",
    "Orders": "ออเดอร์",
    "Active tables": "โต๊ะที่ใช้งาน",
    "Open orders": "ออเดอร์ที่เปิดอยู่",
    "Avg. order": "ยอดเฉลี่ยต่อออเดอร์",
    "Ready to pay": "รอชำระเงิน",
    "Waiting": "รอจัดทำ",
    "Preparing": "กำลังจัดทำ",
    "Ready": "พร้อมแล้ว",
    "Profiles": "โปรไฟล์",
    "Overview": "ภาพรวม",
    "Assessments": "การประเมิน",
    "Learners": "ผู้เรียน",
    "Insights": "ข้อมูลเชิงลึก",
    "Nutrition": "โภชนาการ",
    "Programs": "โปรแกรม",
    "Progress": "ความคืบหน้า",
    "Administrator": "ผู้ดูแลระบบ",
    "Menu": "เมนู",
    "Reports": "รายงาน",
    "Problem solving": "การแก้ปัญหา",
    "Communication": "การสื่อสาร",
    "Digital literacy": "ความรู้ด้านดิจิทัล",
    "Creativity": "ความคิดสร้างสรรค์",
    "Critical thinking": "การคิดเชิงวิพากษ์",
    "Teamwork": "การทำงานเป็นทีม",
    "Adaptability": "การปรับตัว",
    "Data literacy": "ความรู้ด้านข้อมูล",
    "New": "ใหม่",
    "6 available": "ว่าง 6 โต๊ะ",
    "Digital skills": "ทักษะดิจิทัล",
    "Creative skills": "ทักษะความคิดสร้างสรรค์",
    "Soft skills": "ทักษะทางสังคม",
    "Design": "การออกแบบ",
    "+18 this week": "เพิ่ม 18 ในสัปดาห์นี้",
    "+9 points": "เพิ่ม 9 คะแนน",
    "+24 today": "เพิ่ม 24 วันนี้",
    "Skill pathways": "เส้นทางทักษะ",
    "4 new": "ใหม่ 4 รายการ",
    "Completion rate": "อัตราการทำสำเร็จ",
    "Data analytics": "การวิเคราะห์ข้อมูล",
    "12 skills": "12 ทักษะ",
    "UX design": "การออกแบบ UX",
    "9 skills": "9 ทักษะ",
    "Web development": "การพัฒนาเว็บ",
    "14 skills": "14 ทักษะ",
    "AI foundations": "พื้นฐาน AI",
    "8 skills": "8 ทักษะ",
    "1,840 kcal": "1,840 กิโลแคลอรี",
    "12 days": "12 วัน",
    "420 kcal": "420 กิโลแคลอรี",
    "610 kcal": "610 กิโลแคลอรี",
    "25 min": "25 นาที",
    "08 min": "8 นาที",
    "05 min": "5 นาที",
    "03 min": "3 นาที",
    "Breakfast": "อาหารเช้า",
    "Lunch": "อาหารกลางวัน",
    "Afternoon walk": "เดินเล่นช่วงบ่าย",
    "Water goal": "เป้าหมายการดื่มน้ำ",
    "1,240 kcal": "1,240 กิโลแคลอรี",
    "4 servings": "4 หน่วยบริโภค",
    "Oatmeal bowl": "ข้าวโอ๊ตหนึ่งถ้วย",
    "320 kcal": "320 กิโลแคลอรี",
    "Chicken salad": "สลัดไก่",
    "465 kcal": "465 กิโลแคลอรี",
    "Greek yogurt": "โยเกิร์ตกรีก",
    "180 kcal": "180 กิโลแคลอรี",
    "Daily total": "รวมต่อวัน",
    "4 workouts": "ออกกำลังกาย 4 ครั้ง",
    "2.5 hours": "2.5 ชั่วโมง",
    "Today": "วันนี้",
    "Full body strength": "ฝึกความแข็งแรงทั่วร่างกาย",
    "30 min": "30 นาที",
    "Morning yoga": "โยคะตอนเช้า",
    "20 min": "20 นาที",
    "Core essentials": "ฝึกกล้ามเนื้อแกนกลาง",
    "15 min": "15 นาที",
    "Recovery stretch": "ยืดเหยียดเพื่อฟื้นฟู",
    "12 min": "12 นาที",
    "#2381 · Table 08": "#2381 · โต๊ะ 08",
    "#2380 · Takeaway": "#2380 · ซื้อกลับ",
    "#2379 · Delivery": "#2379 · จัดส่ง",
    "#2378 · Dine-in": "#2378 · รับประทานที่ร้าน",
    "#2379 · Table 12": "#2379 · โต๊ะ 12",
    "#2378 · Delivery": "#2378 · จัดส่ง",
    "Project preview": "ตัวอย่างโปรเจกต์",
    "carousel": "ภาพสไลด์",
    "PROJECT PREVIEW": "ตัวอย่างโปรเจกต์",
    "UI CONCEPT PREVIEW": "ตัวอย่างแนวคิด UI",
    "MOCKUP": "ภาพจำลอง",
    "Today's Sales": "ยอดขายวันนี้",
    "Average match": "คะแนนความสอดคล้องเฉลี่ย",
    "Top skill": "ทักษะเด่น",
    "Water": "น้ำดื่ม",
    "Active streak": "จำนวนวันที่ทำต่อเนื่อง",
    "Calories today": "แคลอรีวันนี้",
    "Protein": "โปรตีน",
    "Vegetables": "ผัก",
    "Weekly sessions": "จำนวนครั้งในสัปดาห์นี้",
    "Active time": "เวลาออกกำลังกาย",
    "Next session": "ครั้งถัดไป",
    "+8 today": "เพิ่ม 8 วันนี้",
    "+4 new": "เพิ่มใหม่ 4 รายการ",
    "This shift": "กะนี้",
    "2 waiting": "รอ 2 ออเดอร์",
    "2 urgent": "เร่งด่วน 2 ออเดอร์",
    "4 due soon": "ครบกำหนด 4 ออเดอร์",
    "2 min avg.": "เฉลี่ย 2 นาที",
    "3 meals logged": "บันทึกแล้ว 3 มื้อ",
    "82% of goal": "82% ของเป้าหมาย",
    "+1 this week": "เพิ่ม 1 ครั้งในสัปดาห์นี้",
    "72% of goal": "72% ของเป้าหมาย",
    "5 / 8 glasses": "5 / 8 แก้ว",
    "Keep it up": "ทำต่อไปนะ",
    "+1 today": "เพิ่ม 1 วันนี้",
    "Great pace": "ทำได้ดีมาก",
    "Upper body": "ช่วงบน",
    "Dine-in": "รับประทานที่ร้าน",
    "Takeaway": "ซื้อกลับ",
    "Delivery": "จัดส่ง",
    "Served": "เสิร์ฟแล้ว",
    "Mains": "อาหารจานหลัก",
    "Drinks": "เครื่องดื่ม",
    "Packed": "บรรจุแล้ว",
    "Pad Thai": "ผัดไทย",
    "Thai milk tea": "ชาไทย",
    "Spring rolls": "ปอเปี๊ยะทอด",
    "Subtotal": "ยอดรวมย่อย",
    "Strong": "โดดเด่น",
    "Growing": "กำลังพัฒนา",
    "Excellent": "ยอดเยี่ยม",
    "Top 5%": "5% แรก",
    "Top 10%": "10% แรก",
    "Top 15%": "15% แรก",
    "Top 20%": "20% แรก",
    "Popular": "ยอดนิยม",
    "Trending": "กำลังเป็นที่นิยม",
    "In demand": "เป็นที่ต้องการ",
    "Completed": "เสร็จแล้ว",
    "Up next": "รายการถัดไป",
    "In progress": "กำลังดำเนินการ",
    "On track": "ตามเป้าหมาย",
    "Snack": "ของว่าง",
    "Beginner": "ผู้เริ่มต้น",
    "All levels": "ทุกระดับ",
    "Intermediate": "ระดับกลาง",
    "Recommended": "แนะนำ",
    "Back": "ย้อนกลับ",
    "Phone": "โทรศัพท์",
    "← Back": "← ย้อนกลับ",
    "← Back to portfolio": "← กลับไปยังผลงาน",
    "A cloud-based, multi-tenant restaurant management and point-of-sale platform.": "แพลตฟอร์มบริหารจัดการร้านอาหารและระบบขายหน้าร้านบนคลาวด์ รองรับหลายร้านค้า",
    "A three-day hackathon prototype for assessing skills and visualizing results.": "ต้นแบบจากแฮกกาธอนสามวันสำหรับประเมินทักษะและแสดงผลการวิเคราะห์",
    "A web app for exploring food nutrition and exercise programs.": "เว็บแอปสำหรับสำรวจข้อมูลโภชนาการและโปรแกรมออกกำลังกาย",
    "SmartPOS brings restaurant operations together in one platform, from store management and front-counter sales to kitchen order tracking and QR-based customer ordering.": "SmartPOS รวมการจัดการร้านอาหารไว้ในแพลตฟอร์มเดียว ตั้งแต่การจัดการร้านและการขายหน้าร้าน ไปจนถึงการติดตามออเดอร์ในครัวและการสั่งอาหารผ่าน QR",
    "AImatchSkills turns skill-assessment results into interactive profiles, helping users explore strengths through clear radar and bar charts. The prototype was selected by SEDA for enterprise development.": "AImatchSkills เปลี่ยนผลการประเมินทักษะให้เป็นโปรไฟล์แบบโต้ตอบ ช่วยให้ผู้ใช้สำรวจจุดแข็งผ่านกราฟเรดาร์และกราฟแท่งที่เข้าใจง่าย ผลงานต้นแบบนี้ได้รับคัดเลือกจาก SEDA เพื่อต่อยอดสู่ภาคธุรกิจ",
    "HealthyMe is an online fitness and wellness application with user accounts, food and calorie information, and guided exercise programs. Administrators can manage food entries and workout content.": "HealthyMe เป็นแอปพลิเคชันฟิตเนสและสุขภาพออนไลน์ที่มีระบบบัญชีผู้ใช้ ข้อมูลอาหารและแคลอรี รวมถึงโปรแกรมออกกำลังกายพร้อมคำแนะนำ ผู้ดูแลระบบสามารถจัดการข้อมูลอาหารและเนื้อหาการออกกำลังกายได้",
    "Manage restaurants, menus, tables, stock, staff, promotions, and sales reports.": "จัดการร้านอาหาร เมนู โต๊ะ สต็อก พนักงาน โปรโมชัน และรายงานยอดขาย",
    "Process orders, bills, and cash or PromptPay payments at the point of sale.": "จัดการออเดอร์และใบเสร็จ พร้อมรับชำระด้วยเงินสดหรือ PromptPay ที่จุดขาย",
    "Track kitchen orders in a real-time Kitchen Display System with sound alerts.": "ติดตามออเดอร์ในครัวแบบเรียลไทม์ผ่านระบบแสดงรายการอาหาร พร้อมเสียงแจ้งเตือน",
    "Let customers scan table QR codes to order for dine-in, takeaway, or delivery.": "ให้ลูกค้าสแกน QR ที่โต๊ะเพื่อสั่งอาหาร รับประทานที่ร้าน ซื้อกลับ หรือจัดส่ง",
    "Support Thai and English throughout the application.": "รองรับภาษาไทยและภาษาอังกฤษทั่วทั้งแอปพลิเคชัน",
    "Visualize skill profiles with interactive Chart.js radar and bar charts.": "แสดงโปรไฟล์ทักษะด้วยกราฟเรดาร์และกราฟแท่งแบบโต้ตอบจาก Chart.js",
    "Build and present a working web-app prototype during a three-day hackathon.": "พัฒนาและนำเสนอต้นแบบเว็บแอปที่ใช้งานได้จริงในแฮกกาธอนสามวัน",
    "Selected by SEDA for enterprise development.": "ได้รับคัดเลือกจาก SEDA เพื่อต่อยอดสู่ภาคธุรกิจ",
    "Browse and search food entries with calorie and serving information.": "เลือกดูและค้นหารายการอาหารพร้อมข้อมูลแคลอรีและปริมาณต่อหนึ่งหน่วยบริโภค",
    "View exercise programs and their descriptions and video content.": "ดูโปรแกรมออกกำลังกายพร้อมคำอธิบายและวิดีโอประกอบ",
    "Provide user sign-in and registration flows.": "รองรับการเข้าสู่ระบบและการสมัครบัญชีผู้ใช้",
    "Manage food and exercise-program content through administration pages.": "จัดการเนื้อหาอาหารและโปรแกรมออกกำลังกายผ่านหน้าสำหรับผู้ดูแลระบบ",
    "SmartPOS Platform project previews": "ตัวอย่างโปรเจกต์ SmartPOS Platform",
    "AImatchSkills project previews": "ตัวอย่างโปรเจกต์ AImatchSkills",
    "HealthyMe project previews": "ตัวอย่างโปรเจกต์ HealthyMe"
  };
  const prefixes = [["I build", "ฉันสร้าง "]];
  const typedPhrases = [
    ["React apps", "เว็บแอปพลิเคชัน"],
    ["Node.js APIs", "ระบบหลังบ้าน"],
    ["clean UI/UX", "หน้าตาใช้งานง่าย"],
    ["ideas into products", "เปลี่ยนไอเดียเป็นผลงาน"]
  ];
  const keys = {
    language: "markdev-language",
    theme: "markdev-theme"
  };
  const validLanguage = value => value === "th" || value === "en";
  const validTheme = value => value === "light" || value === "dark";
  const readPreference = (key, validate, fallback) => {
    try {
      const value = window.localStorage.getItem(key);
      return validate(value) ? value : fallback;
    } catch (error) {
      console.warn("Could not read saved site preferences.", error);
      return fallback;
    }
  };
  const savePreference = (key, value) => {
    try {
      window.localStorage.setItem(key, value);
    } catch (error) {
      console.warn("Could not save site preferences.", error);
    }
  };
  let language = readPreference(keys.language, validLanguage, "en");
  let theme = readPreference(keys.theme, validTheme, "dark");
  const originalText = new WeakMap();
  const translatedText = new WeakMap();
  const originalAttributes = new WeakMap();
  const translatedAttributes = new WeakMap();

  const localize = (value, textNode) => {
    if (language !== "th") return value;
    const leading = value.match(/^\s*/)[0];
    const trailing = value.match(/\s*$/)[0];
    const key = value.trim();
    if (translations[key]) return leading + translations[key] + trailing;
    const prefix = prefixes.find(([source]) => key.startsWith(source));
    if (prefix) return leading + prefix[1] + key.slice(prefix[0].length) + trailing;
    const typedContainer = textNode && textNode.parentElement && textNode.parentElement.closest("[data-typed-copy]");
    const typed = typedContainer && typedPhrases.find(([source]) => source.startsWith(key) && key.length > 0);
    if (typed) {
      const length = Math.ceil(typed[1].length * key.length / typed[0].length);
      return leading + typed[1].slice(0, length) + trailing;
    }
    const previewLabel = key.match(/^Show preview (\d+): (.+)$/);
    if (previewLabel) return `แสดงภาพตัวอย่าง ${previewLabel[1]}: ${localize(previewLabel[2])}`;
    const previewsLabel = key.match(/^(.+) project previews$/);
    if (previewsLabel) return `ตัวอย่างโปรเจกต์ ${localize(previewsLabel[1])}`;
    const imageLabel = key.match(/^(.+?) (Store Dashboard|Point of Sale|Kitchen Display|Skills Overview|Assessment Results|Talent Insights|Wellness Dashboard|Nutrition Planner|Exercise Programs) preview$/);
    if (imageLabel) return `${localize(imageLabel[1])} ${localize(imageLabel[2])} — ตัวอย่างหน้าจอ`;
    return value;
  };
  const applyTheme = () => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  };
  const translateTextNode = node => {
    const current = node.nodeValue;
    const previousTranslation = translatedText.get(node);
    if (previousTranslation !== undefined && current !== previousTranslation) originalText.set(node, current);
    else if (!originalText.has(node)) originalText.set(node, current);
    const translated = localize(originalText.get(node), node);
    if (current !== translated) node.nodeValue = translated;
    translatedText.set(node, translated);
  };
  const translatableAttributes = ["aria-label", "aria-roledescription", "alt", "data-title", "placeholder", "title"];
  const translateElement = element => {
    let originals = originalAttributes.get(element);
    let lastTranslations = translatedAttributes.get(element);
    if (!originals) {
      originals = new Map();
      lastTranslations = new Map();
      originalAttributes.set(element, originals);
      translatedAttributes.set(element, lastTranslations);
    }
    translatableAttributes.forEach(attribute => {
      if (!element.hasAttribute(attribute)) return;
      const current = element.getAttribute(attribute);
      const previousTranslation = lastTranslations.get(attribute);
      if (previousTranslation !== undefined && current !== previousTranslation) originals.set(attribute, current);
      else if (!originals.has(attribute)) originals.set(attribute, current);
      const translated = localize(originals.get(attribute));
      if (current !== translated) element.setAttribute(attribute, translated);
      lastTranslations.set(attribute, translated);
    });
  };
  const translateTree = root => {
    if (root.nodeType === Node.TEXT_NODE) {
      translateTextNode(root);
      return;
    }
    if (root.nodeType === Node.ELEMENT_NODE) {
      translateElement(root);
      if (root.matches("script,style")) return;
    }
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (!node.parentElement.closest("script,style")) translateTextNode(node);
    }
    if (root.querySelectorAll) root.querySelectorAll("*").forEach(translateElement);
  };
  const updateControls = () => {
    const themeButton = document.querySelector("[data-site-theme]");
    if (themeButton) {
      const dark = theme === "dark";
      themeButton.querySelector("[data-theme-icon]").textContent = dark ? "☾" : "☀";
      themeButton.setAttribute("aria-label", localize(dark ? "Switch to light mode" : "Switch to dark mode"));
    }
    document.querySelectorAll("[data-site-language]").forEach(button => {
      const active = button.dataset.siteLanguage === language;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
      button.setAttribute("aria-label", localize(button.dataset.siteLanguage === "en" ? "Switch language to English" : "Switch language to Thai"));
    });
  };
  const notify = () => window.dispatchEvent(new CustomEvent("sitepreferenceschange", { detail: { language, theme } }));
  const mountControls = () => {
    const host = document.getElementById("site-controls-root");
    if (!host) return;
    host.innerHTML = `<div class="site-controls" role="group" aria-label="${localize("Select language")}">
      <button type="button" class="site-theme-button" data-site-theme><span data-theme-icon aria-hidden="true"></span></button>
      <div class="site-language-switch" role="group" aria-label="${localize("Select language")}">
        <button type="button" data-site-language="en">EN</button>
        <button type="button" data-site-language="th">TH</button>
      </div>
    </div>`;
    host.querySelector("[data-site-theme]").addEventListener("click", () => {
      theme = theme === "dark" ? "light" : "dark";
      applyTheme();
      savePreference(keys.theme, theme);
      updateControls();
      notify();
    });
    host.querySelectorAll("[data-site-language]").forEach(button => {
      button.addEventListener("click", () => {
        language = button.dataset.siteLanguage;
        document.documentElement.lang = language;
        savePreference(keys.language, language);
        translateTree(document.documentElement);
        updateControls();
        notify();
      });
    });
    updateControls();
  };
  const initialize = () => {
    mountControls();
    translateTree(document.documentElement);
    const observer = new MutationObserver(records => {
      records.forEach(record => {
        if (record.type === "characterData") translateTextNode(record.target);
        else if (record.type === "attributes") translateElement(record.target);
        else record.addedNodes.forEach(node => translateTree(node));
      });
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: translatableAttributes,
      characterData: true,
      childList: true,
      subtree: true
    });
  };

  document.documentElement.lang = language;
  applyTheme();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initialize, { once: true });
  else initialize();

  return {
    get language() { return language; },
    get theme() { return theme; },
    t: localize
  };
})();
