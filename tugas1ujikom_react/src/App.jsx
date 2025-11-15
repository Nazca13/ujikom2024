// mengimpor hook useState dari react
import { useState } from "react";

// mendefinisikan komponen utama bernama App
function App() {

  // membuat state untuk menyimpan nilai input dan hasil
  const [nilaiA, setNilaiA] = useState(""); // nilai pertama
  const [nilaiB, setNilaiB] = useState(""); // nilai kedua
  const [operator, setOperator] = useState(""); // operator matematika
  const [hasil, setHasil] = useState(""); // hasil perhitungan
  
  // fungsi untuk melakukan perhitungan
  const hitung = () => {
    const a = parseFloat(nilaiA); // ubah nilaiA dari string ke angka
    const b = parseFloat(nilaiB); // ubah nilaiB dari string ke angka
    const op = operator.trim(); // hilangkan spasi di sekitar operator
    let output; // variabel sementara untuk menampung hasil

    // validasi input
    if (isNaN(a) || isNaN(b)) {
      output = "Masukkan angka yang valid!"; // jika input bukan angka
    } else if (op === "+") {
      output = a + b; // operasi penjumlahan
    } else if (op === "-") {
      output = a - b; // operasi pengurangan
    } else if (op === "*") {
      output = a * b; // operasi perkalian
    } else if (op === "/") {
      output = b !== 0 ? a / b : "Tidak bisa dibagi nol!"; // operasi pembagian
    } else {
      output = "Operator tidak dikenali!"; // jika operator tidak valid
    }

    setHasil(output); // simpan hasil ke state agar tampil di layar
  };

  // tampilan aplikasi
  return (
    <div className="container">
      <h2>Kalkulator</h2> {/* judul aplikasi */}

      {/* input nilai A */}
      <input
        type="number"
        placeholder="Masukkan nilai A"
        value={nilaiA}
        onChange={(e) => setNilaiA(e.target.value)}
      />

      {/* input nilai B */}
      <input
        type="number"
        placeholder="Masukkan nilai B"
        value={nilaiB}
        onChange={(e) => setNilaiB(e.target.value)}
      />

      {/* input operator */}
      <input
        type="text"
        placeholder="Operator (+, -, *, /)"
        value={operator}
        onChange={(e) => setOperator(e.target.value)}
      />

      {/* tombol untuk menghitung */}
      <button onClick={hitung}>Hitung</button>

      {/* menampilkan hasil */}
      <h3>{hasil}</h3>
    </div>
  );
}

// mengekspor komponen agar bisa digunakan di file lain
export default App;
