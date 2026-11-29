const SiteUI = (() => {
  const translations = {
    "Home": "หน้าแรก",
    "About": "เกี่ยวกับฉัน",
    "Portfolio": "ผลงาน",
    "Contact": "ติดต่อ",
    "MarkDev. — Web Developer | Web Application Developer": "MarkDev. — นักพัฒนาเว็บ | นักพัฒนาเว็บแอปพลิเคชัน",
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
    "Web Developer": "นักพัฒนาเว็บและแอปพลิเคชัน",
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
    "Co-op Ready": "พร้อมรับสหกิจศึกษา",
    "Korawit Sutthitham (Mark)": "กรวิชญ์ สุทธิธรรม (มาร์ค)",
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
    "Certificates": "เกียรติบัตร",
    "Achievements": "รางวัลและความสำเร็จ",
    "Click to add certificate image": "คลิกเพื่อเพิ่มรูปประกาศนียบัตร",
    "Digitech Hack the Research 2026": "Digitech Hack the Research 2026",
    "Next-Gen Project Leader 2025": "ผู้นำโครงการ Next-Gen 2025",
    "SUT-Digital Hackathon 2026": "SUT-Digital Hackathon 2026",
    "SUT-Digitech Youth Leadership Program 2026": "โครงการพัฒนาผู้นำเยาวชน SUT-Digitech 2026",
    "User Experience Design 2025": "การออกแบบประสบการณ์ผู้ใช้ 2025",
    "Digital Technology Management 2024": "การบริหารเทคโนโลยีดิจิทัล 2024",
    "Click to change logo": "คลิกเพื่อเปลี่ยนโลโก้",
    "Korawit Sutthitham profile photo": "รูปโปรไฟล์ของกรวิชญ์ สุทธิธรรม",
    "Suranaree University of Technology logo": "โลโก้มหาวิทยาลัยเทคโนโลยีสุรนารี",
    "Nongkipittayakom School logo": "โลโก้โรงเรียนหนองกี่พิทยาคม",
    "Frontend": "ส่วนหน้า",
    "Backend / DB": "ส่วนหลัง / ฐานข้อมูล",
    "Tools": "เครื่องมือ",
    "PROJECT PREVIEW": "ตัวอย่างโปรเจกต์",
    "WEB & APP SCREENS": "หน้าจอเว็บและแอป",
    "WEBSITE": "เว็บไซต์",
    "MOBILE APP": "แอปมือถือ",
    "LANDING PAGE": "หน้าแนะนำระบบ",
    "AI SKILL PLATFORM": "แพลตฟอร์มทักษะ AI",
    "SYSTEM SCREENSHOTS": "ภาพหน้าจอระบบ",
    "REAL UI": "หน้าจอระบบจริง",
    "AI-Ready Platform Landing Page": "หน้าแนะนำแพลตฟอร์มเตรียมพร้อมสู่ยุค AI",
    "AI-Ready Curriculum Modules": "หลักสูตรเตรียมพร้อมสู่ยุค AI",
    "Skill Assessment": "แบบประเมินทักษะ",
    "Learner Dashboard": "แดชบอร์ดผู้เรียน",
    "Career Recommendations": "แนะนำอาชีพ",
    "Personalized Learning Path": "เส้นทางการเรียนรู้เฉพาะบุคคล",
    "Course Marketplace": "ตลาดคอร์สเรียน",
    "Tutor Marketplace": "ตลาดติวเตอร์",
    "Job & Company Recommendations": "แนะนำงานและบริษัท",
    "Teacher Dashboard": "แดชบอร์ดผู้สอน",
    "Premium Membership": "สมาชิก Premium",
    "AI Resume Analyzer": "วิเคราะห์เรซูเม่ด้วย AI",
    "Course & Package Checkout": "ชำระเงินคอร์สและแพ็กเกจ",
    "Introduces skill-gap assessment and digital curriculum for AI-ready careers.": "แนะนำแบบประเมินช่องว่างทักษะและหลักสูตรดิจิทัลเพื่อเตรียมพร้อมสู่อาชีพยุค AI",
    "Six modules cover AI literacy, prompt engineering, analytics, ethics, career skills, and projects.": "รวม 6 โมดูล ตั้งแต่พื้นฐาน AI การเขียนพรอมป์ต์ การวิเคราะห์ข้อมูล จริยธรรม ไปจนถึงทักษะอาชีพและโปรเจกต์",
    "Answer career-specific questions to identify current skills and areas to improve.": "ตอบคำถามตามสายอาชีพเพื่อประเมินทักษะปัจจุบันและจุดที่ควรพัฒนา",
    "Review assessment results, skill-gap charts, and readiness scores in one place.": "ดูผลประเมิน กราฟช่องว่างทักษะ และคะแนนความพร้อมได้ในหน้าเดียว",
    "Compare career matches and suggested courses based on your skill profile.": "เปรียบเทียบอาชีพที่เหมาะสมและคอร์สแนะนำตามโปรไฟล์ทักษะ",
    "Follow a six-step path from AI basics through hands-on projects.": "เรียนตาม 6 ขั้นตอน ตั้งแต่พื้นฐาน AI จนถึงการลงมือทำโปรเจกต์",
    "Browse courses and see which career tools are included with premium plans.": "เลือกดูคอร์สและเครื่องมือด้านอาชีพที่รวมอยู่ในแพ็กเกจ Premium",
    "Find tutors by expertise, hourly rate, and learner rating.": "ค้นหาติวเตอร์ตามความเชี่ยวชาญ ราคาเรียนต่อชั่วโมง และคะแนนรีวิว",
    "Explore roles that match your skills, with salary and requirements information.": "ดูตำแหน่งงานที่ตรงกับทักษะ พร้อมข้อมูลเงินเดือนและคุณสมบัติ",
    "View learner readiness, in-demand skills, and skill-gap analytics.": "ติดตามความพร้อมของผู้เรียน ทักษะที่ตลาดต้องการ และผลวิเคราะห์ช่องว่างทักษะ",
    "Paid plans add AI-assisted resume analysis, mock interviews, and career-roadmap tools.": "แพ็กเกจแบบชำระเงินเพิ่มเครื่องมือ AI เช่น วิเคราะห์เรซูเม่ ฝึกสัมภาษณ์จำลอง และวางแผนเส้นทางอาชีพ",
    "Upload a resume for AI-generated role matches and suggestions for skills to strengthen.": "อัปโหลดเรซูเม่เพื่อรับคำแนะนำจาก AI เรื่องตำแหน่งงานที่เหมาะและทักษะที่ควรเสริม",
    "Review selected courses and subscription details before the demo payment step.": "ตรวจสอบคอร์สและแพ็กเกจที่เลือกก่อนเข้าสู่ขั้นตอนชำระเงินตัวอย่าง",
    "Details": "รายละเอียด",
    "GitHub link unavailable": "ไม่มีลิงก์ GitHub",
    "GitHub repository link not available": "ไม่มีลิงก์ GitHub repository",
    "Selected by SEDA": "ได้รับคัดเลือกโดย SEDA",
    "A hackathon where our skill-assessment prototype was chosen for enterprise development.": "ผลงานต้นแบบด้านการประเมินทักษะจากแฮกกาธอนได้รับคัดเลือกโดย SEDA เพื่อต่อยอดสู่ภาคธุรกิจ",
    "Leadership program": "โครงการพัฒนาภาวะผู้นำ",
    "Led a team project and practiced planning, communication and delivery.": "นำทีมทำโปรเจกต์ พร้อมฝึกการวางแผน การสื่อสาร และการส่งมอบงาน",
    "Panyachon Kon Dontri #26": "ปัญญาชน ฅนดนตรี #26",
    "1st Runner-Up": "รองชนะเลิศอันดับ 1",
    "Earned 1st Runner-Up in a music competition at Suranaree University of Technology.": "ได้รับรางวัลรองชนะเลิศอันดับ 1 จากการแข่งขันดนตรี ณ มหาวิทยาลัยเทคโนโลยีสุรนารี",
    "Activity photos": "ภาพกิจกรรม",
    "Previous photo": "ภาพก่อนหน้า",
    "Next photo": "ภาพถัดไป",
    "Hack the Research event group photo": "ภาพหมู่ผู้เข้าร่วมกิจกรรม Hack the Research",
    "Hack the Research student project workshop": "บรรยากาศเวิร์กช็อปโปรเจกต์ของนักศึกษาในกิจกรรม Hack the Research",
    "Next-Gen Project Leader team discussion": "การทำงานกลุ่มของโครงการ Next-Gen Project Leader",
    "Next-Gen Project Leader group activity": "กิจกรรมกลุ่มในโครงการ Next-Gen Project Leader",
    "Panyachon Kon Dontri #26 concert stage": "เวทีประกวดดนตรี ปัญญาชน ฅนดนตรี #26",
    "Panyachon Kon Dontri #26 contestants on stage": "ผู้เข้าแข่งขันบนเวที ปัญญาชน ฅนดนตรี #26",
    "Panyachon Kon Dontri #26 prize presentation": "ช่วงมอบรางวัลการแข่งขัน ปัญญาชน ฅนดนตรี #26",
    "Guitarist performing at Panyachon Kon Dontri #26": "นักดนตรีกำลังแสดงกีตาร์ในงาน ปัญญาชน ฅนดนตรี #26",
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
    "Gmail opened with your message ready. Review it and click Send.": "เปิด Gmail พร้อมข้อความแล้ว กรุณาตรวจสอบและกดส่ง",
    "Gmail could not open because pop-ups are blocked. Allow pop-ups and try again.": "เปิด Gmail ไม่ได้เนื่องจากเบราว์เซอร์บล็อกป๊อปอัป กรุณาอนุญาตป๊อปอัปแล้วลองอีกครั้ง",
    "Contact details": "ข้อมูลติดต่อ",
    "Let’s connect": "มาทำความรู้จักกัน",
    "The best way to reach me is by email. You can also find me on GitHub or give me a call.": "ติดต่อฉันได้สะดวกที่สุดทางอีเมล หรือพบกันได้บน GitHub และทางโทรศัพท์",
    "Open to new opportunities": "พร้อมรับโอกาสใหม่ ๆ",
    "Building modern web experiences with clean code and interactive UI": "สร้างประสบการณ์เว็บสมัยใหม่ด้วยโค้ดที่เป็นระเบียบและ UI ที่โต้ตอบได้",
    "Back to Top ↑": "กลับไปด้านบน ↑",
    "© 2026 Korawit Sutthitham. All rights reserved.": "© 2026 กรวิชญ์ สุทธิธรรม สงวนลิขสิทธิ์",
    "Back to portfolio": "กลับไปยังผลงาน",
    "Print / Save as PDF": "พิมพ์ / บันทึกเป็น PDF",
    "Resume / CV — Korawit Sutthitham": "ประวัติย่อ / CV — กรวิชญ์ สุทธิธรรม",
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
    "Landing Page": "หน้าแนะนำระบบ",
    "Super Admin Dashboard": "แดชบอร์ดผู้ดูแลระบบสูงสุด",
    "Store Owner Dashboard": "แดชบอร์ดเจ้าของร้าน",
    "POS Table Layout": "ผังโต๊ะและระบบ POS",
    "Kitchen Display System (KDS)": "ระบบแสดงออเดอร์ในครัว (KDS)",
    "Customer QR Ordering": "ระบบสั่งอาหารผ่าน QR สำหรับลูกค้า",
    "Delivery & Maps Integration": "ระบบจัดส่งและแผนที่",
    "Live Delivery Tracking": "ติดตามการจัดส่งแบบเรียลไทม์",
    "Introduce SmartPOS features and guide restaurants to get started.": "แนะนำฟีเจอร์หลักของ SmartPOS และช่องทางเริ่มต้นใช้งานสำหรับร้านอาหาร",
    "Manage stores, users, and platform activity from one dashboard.": "จัดการร้านค้า ผู้ใช้ และภาพรวมการทำงานจากหน้าผู้ดูแลระบบ",
    "Review sales, orders, stock, and store performance at a glance.": "ดูยอดขาย ออเดอร์ สต็อก และภาพรวมการทำงานของร้าน",
    "View table status and manage dine-in orders from the POS.": "ตรวจสอบสถานะโต๊ะและจัดการออเดอร์หน้าร้านจากระบบ POS",
    "Track incoming kitchen orders by status and preparation progress.": "ติดตามออเดอร์ในครัว แยกตามสถานะและความคืบหน้าการปรุง",
    "Let customers scan a table QR code, choose dishes, and place orders.": "ให้ลูกค้าสแกน QR ที่โต๊ะ เลือกเมนู และส่งออเดอร์ผ่านมือถือ",
    "Check delivery addresses, distance, and service area on the map.": "ตรวจสอบที่อยู่จัดส่ง ระยะทาง และพื้นที่ให้บริการบนแผนที่",
    "Follow the delivery route and order progress from store to customer.": "ติดตามเส้นทางจัดส่งและสถานะออเดอร์จากร้านถึงลูกค้า",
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
    "Web Developer / Web Application Developer": "นักพัฒนาเว็บและแอปพลิเคชัน",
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
    "A wellness website and mobile app for nutrition, health tracking, and exercise.": "เว็บไซต์และแอปมือถือเพื่อดูแลโภชนาการ ติดตามสุขภาพ และออกกำลังกาย",
    "SmartPOS brings restaurant operations together in one platform, from store management and front-counter sales to kitchen order tracking and QR-based customer ordering.": "SmartPOS รวมการจัดการร้านอาหารไว้ในแพลตฟอร์มเดียว ตั้งแต่การจัดการร้านและการขายหน้าร้าน ไปจนถึงการติดตามออเดอร์ในครัวและการสั่งอาหารผ่าน QR",
    "AImatchSkills turns skill-assessment results into interactive profiles, helping users explore strengths through clear radar and bar charts. The prototype was selected by SEDA for enterprise development.": "AImatchSkills เปลี่ยนผลการประเมินทักษะให้เป็นโปรไฟล์แบบโต้ตอบ ช่วยให้ผู้ใช้สำรวจจุดแข็งผ่านกราฟเรดาร์และกราฟแท่งที่เข้าใจง่าย ผลงานต้นแบบนี้ได้รับคัดเลือกจาก SEDA เพื่อต่อยอดสู่ภาคธุรกิจ",
    "HealthyMe combines a wellness website and mobile app for food and calorie tracking, personalized activity plans, and body measurements. Administrators can manage food and workout content.": "HealthyMe รวมเว็บไซต์และแอปมือถือสำหรับติดตามอาหารและแคลอรี วางแผนกิจกรรมเฉพาะบุคคล และบันทึกสัดส่วนร่างกาย พร้อมระบบจัดการข้อมูลอาหารและโปรแกรมออกกำลังกายสำหรับผู้ดูแล",
    "Manage restaurants, menus, tables, stock, staff, promotions, and sales reports.": "จัดการร้านอาหาร เมนู โต๊ะ สต็อก พนักงาน โปรโมชัน และรายงานยอดขาย",
    "Process orders, bills, and cash or PromptPay payments at the point of sale.": "จัดการออเดอร์และใบเสร็จ พร้อมรับชำระด้วยเงินสดหรือ PromptPay ที่จุดขาย",
    "Track kitchen orders in a real-time Kitchen Display System with sound alerts.": "ติดตามออเดอร์ในครัวแบบเรียลไทม์ผ่านระบบแสดงรายการอาหาร พร้อมเสียงแจ้งเตือน",
    "Let customers scan table QR codes to order for dine-in, takeaway, or delivery.": "ให้ลูกค้าสแกน QR ที่โต๊ะเพื่อสั่งอาหาร รับประทานที่ร้าน ซื้อกลับ หรือจัดส่ง",
    "Support Thai and English throughout the application.": "รองรับภาษาไทยและภาษาอังกฤษทั่วทั้งแอปพลิเคชัน",
    "Visualize skill profiles with interactive Chart.js radar and bar charts.": "แสดงโปรไฟล์ทักษะด้วยกราฟเรดาร์และกราฟแท่งแบบโต้ตอบจาก Chart.js",
    "Build and present a working web-app prototype during a three-day hackathon.": "พัฒนาและนำเสนอต้นแบบเว็บแอปที่ใช้งานได้จริงในแฮกกาธอนสามวัน",
    "Selected by SEDA for enterprise development.": "ได้รับคัดเลือกจาก SEDA เพื่อต่อยอดสู่ภาคธุรกิจ",
    "Premium plans include AI-assisted resume analysis, mock interviews, and career-roadmap tools.": "แพ็กเกจ Premium มีเครื่องมือ AI สำหรับวิเคราะห์เรซูเม่ ฝึกสัมภาษณ์จำลอง และวางแผนเส้นทางอาชีพ",
    "Browse and search food entries with calorie and serving information.": "เลือกดูและค้นหารายการอาหารพร้อมข้อมูลแคลอรีและปริมาณต่อหนึ่งหน่วยบริโภค",
    "View exercise programs and their descriptions and video content.": "ดูโปรแกรมออกกำลังกายพร้อมคำอธิบายและวิดีโอประกอบ",
    "Provide user sign-in and registration flows.": "รองรับการเข้าสู่ระบบและการสมัครบัญชีผู้ใช้",
    "Manage food and exercise-program content through administration pages.": "จัดการเนื้อหาอาหารและโปรแกรมออกกำลังกายผ่านหน้าสำหรับผู้ดูแลระบบ",
    "Website Login": "หน้าเข้าสู่ระบบเว็บไซต์",
    "Website Home Page": "หน้าแรกของเว็บไซต์",
    "Healthy Food Catalog": "รายการอาหารเพื่อสุขภาพ",
    "Workout Programs": "โปรแกรมออกกำลังกาย",
    "Website Contact Us": "หน้าติดต่อเรา",
    "Mobile App Login": "หน้าเข้าสู่ระบบแอป",
    "Mobile App Dashboard": "แดชบอร์ดแอป",
    "Daily Activity & Reminders": "กิจกรรมประจำวันและการแจ้งเตือน",
    "Photo Body Tracking & Health Calculator": "ติดตามรูปร่างด้วยภาพและคำนวณสุขภาพ",
    "Trainer Marketplace": "ค้นหาเทรนเนอร์",
    "Sign in or create an account to access HealthyMe wellness features.": "เข้าสู่ระบบหรือสมัครบัญชีเพื่อใช้งานฟีเจอร์สุขภาพ HealthyMe",
    "Explore calorie tracking, BMI tools, workouts, and health guidance.": "สำรวจเครื่องมือติดตามแคลอรี BMI โปรแกรมออกกำลังกาย และคำแนะนำด้านสุขภาพ",
    "Search meals and review calories and serving sizes.": "ค้นหาเมนูอาหารพร้อมดูแคลอรีและปริมาณต่อหนึ่งหน่วยบริโภค",
    "Browse workout programs including cardio, strength, Pilates, and yoga.": "เลือกดูโปรแกรมคาร์ดิโอ เวทเทรนนิง พิลาทิส และโยคะ",
    "Find contact details and send a message through the website.": "ดูข้อมูลการติดต่อและส่งข้อความผ่านเว็บไซต์",
    "Sign in to access your personal health dashboard and tracking tools.": "เข้าสู่ระบบเพื่อดูแดชบอร์ดสุขภาพและเครื่องมือติดตามส่วนตัว",
    "View your progress and open food, activity, BMI, and trainer features.": "ดูความคืบหน้าและเข้าสู่เมนูอาหาร กิจกรรม BMI และเทรนเนอร์",
    "Review meal and exercise plans and set activity reminders.": "ดูแผนอาหารและออกกำลังกาย พร้อมตั้งการแจ้งเตือนกิจกรรม",
    "Upload or capture photos and calculate BMI, WHtR, and WHR from body measurements.": "อัปโหลดหรือถ่ายภาพ และคำนวณ BMI, WHtR และ WHR จากข้อมูลสัดส่วนร่างกาย",
    "Compare trainers by specialty, rating, and price.": "เปรียบเทียบเทรนเนอร์ตามความเชี่ยวชาญ คะแนนรีวิว และราคา",
    "SmartPOS Platform project previews": "ตัวอย่างโปรเจกต์ SmartPOS Platform",
    "AImatchSkills project previews": "ตัวอย่างโปรเจกต์ AImatchSkills",
    "HealthyMe project previews": "ตัวอย่างโปรเจกต์ HealthyMe",
    "HealthyMe website and mobile app preview": "ตัวอย่างหน้าเว็บไซต์และแอป HealthyMe"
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
    const photoLabel = key.match(/^Photo (\d+) of (\d+)$/);
    if (photoLabel) return `ภาพที่ ${photoLabel[1]} จาก ${photoLabel[2]}`;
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
    const imageLabel = key.match(/^(.+?) (AI-Ready Platform Landing Page|AI-Ready Curriculum Modules|Skill Assessment|Learner Dashboard|Career Recommendations|Personalized Learning Path|Course Marketplace|Tutor Marketplace|Job & Company Recommendations|Teacher Dashboard|Premium Membership|AI Resume Analyzer|Course & Package Checkout|Landing Page|Super Admin Dashboard|Store Owner Dashboard|POS Table Layout|Kitchen Display System \(KDS\)|Customer QR Ordering|Delivery & Maps Integration|Live Delivery Tracking|Store Dashboard|Point of Sale|Kitchen Display|Skills Overview|Assessment Results|Talent Insights|Wellness Dashboard|Nutrition Planner|Exercise Programs|Website Login|Website Home Page|Healthy Food Catalog|Workout Programs|Website Contact Us|Mobile App Login|Mobile App Dashboard|Daily Activity & Reminders|Photo Body Tracking & Health Calculator|Trainer Marketplace) preview$/);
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
