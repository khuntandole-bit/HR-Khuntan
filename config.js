/* ===== ตั้งค่าระบบ =====
 * FIREBASE : ค่าการเชื่อมต่อจาก Firebase Console ของหน่วยงานท่านเอง (ดูขั้นตอนใน README.md ข้อ 4)
 *            ค่านี้เปิดเผยได้ ความปลอดภัยควบคุมด้วย firestore.rules
 *            ถ้าเป็น null เว็บจะเปิดใน "โหมดทดลอง" (ข้อมูลตัวอย่าง เก็บในเบราว์เซอร์)
 * ORG_NAME / APP_TITLE / CREDIT : ค่าเริ่มต้นเท่านั้น หลังติดตั้งแล้วแก้ได้ที่เมนู "ตั้งค่าหน่วยงาน" ในหน้าเว็บ
 *            (รวมทั้งโลโก้ สีธีม ฟอนต์ และพื้นหลัง)
 */
window.APP_CONFIG = {
  FIREBASE: {
    apiKey: "AIzaSyDauN7NSo74vpPj7M9IBPXgW6eZaqGEA6Q",
    authDomain: "hr-khuntan.firebaseapp.com",
    projectId: "hr-khuntan",
    storageBucket: "hr-khuntan.firebasestorage.app",
    messagingSenderId: "1066302484589",
    appId: "1:1066302484589:web:47bc41fb293c8246150f64",
    measurementId: "G-2PE913L8KN"
  },
  ORG_NAME: "ศูนย์ส่งเสริมการเรียนรู้ระดับอำเภอขุนตาล",
  APP_TITLE: "ระบบงานบุคลากร",
  LOGO: "",
  CREDIT: "พัฒนาระบบโดย สกร.ระดับอำเภอเทิง"
};
