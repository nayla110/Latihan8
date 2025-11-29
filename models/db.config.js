// config/db.config.js
const mysql = require('mysql2');

// Buat pool koneksi ke database
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',        // sesuaikan password MySQL kamu
  database: 'dbpraktikum8', // sesuaikan nama DB
});

// Optional: cek koneksi awal
pool.getConnection((err, conn) => {
  if (err) {
    console.error('Koneksi database gagal:', err);
  } else {
    console.log('Terhubung ke database MySQL');
    conn.release();
  }
});

// Export versi PROMISE, supaya bisa dipakai async/await
module.exports = pool.promise();
