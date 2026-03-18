import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// ĐÂY LÀ ĐOẠN MÃ CẤU HÌNH (Lấy ở bước trước)
const firebaseConfig = {
  apiKey: "AIzaSy...", 
  authDomain: "smartlearningapp-f0330.firebaseapp.com",
  projectId: "smartlearningapp-f0330",
  storageBucket: "smartlearningapp-f0330.firebasestorage.app",
  messagingSenderId: "1077...",
  appId: "1:1077...:web:..."
};

// Khởi tạo Firebase
const app = initializeApp(firebaseConfig);

// Cực kỳ quan trọng: Xuất auth ra để dùng cho LoginScreen
export const auth = getAuth(app);