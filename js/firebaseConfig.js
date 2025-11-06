// Import fungsi utama dari Firebase untuk menghubungkan aplikasi web kita
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-app.js";

// Import fungsi untuk menggunakan layanan Firestore (database dari Firebase)
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-firestore.js";

// (Opsional) Jika kamu ingin memakai Analytics
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-analytics.js";

// ===============================
// 🔹 Data konfigurasi Firebase (dari akun kamu sendiri)
// ===============================
const firebaseConfig = {
  apiKey: "AIzaSyCsqhVTRAWwTJkut0VRtLqHpHGoBGXCGLk",              // kunci API kamu
  authDomain: "input-nilai-mahasiswa-233eb.firebaseapp.com",      // domain autentikasi project
  projectId: "input-nilai-mahasiswa-233eb",                       // ID unik project
  storageBucket: "input-nilai-mahasiswa-233eb.firebasestorage.app", // bucket penyimpanan
  messagingSenderId: "762156429405",                              // ID pesan
  appId: "1:762156429405:web:588c7bb135c6de61511db4",             // ID aplikasi web
  measurementId: "G-V0930CG8TT"                                   // ID analytics (opsional)
};

// ===============================
// 🔹 Mengaktifkan koneksi aplikasi ke Firebase
// ===============================
const app = initializeApp(firebaseConfig);

// (Opsional) Jika kamu ingin mengaktifkan analytics
const analytics = getAnalytics(app);

// ===============================
// 🔹 Mengaktifkan akses ke database Firestore
// ===============================
const db = getFirestore(app);

// Ekspor "db" supaya bisa dipakai di file lain (misalnya dataService.js)
export { db };
