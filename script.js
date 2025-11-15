function hitung() {
  // ambil nilai dari input dengan id 'nilaiA' dan ubah ke tipe angka (desimal)
  let a = parseFloat(document.getElementById('nilaiA').value);

  // ambil nilai dari input dengan id 'nilaiB' dan ubah ke tipe angka (desimal)
  let b = parseFloat(document.getElementById('nilaiB').value);

  // ambil operator dari input (misalnya +, -, *, /) dan hapus spasi
  let op = document.getElementById('operator').value.trim();

  // siapkan variabel kosong untuk menampung hasil perhitungan
  let hasil;

  // cek apakah input bukan angka
  if (isNaN(a) || isNaN(b)) {
    hasil = "Masukkan angka yang valid!"; // Jika bukan angka, beri pesan error
  }

  // jika operator adalah +
  else if (op === "+") {
    hasil = a + b; // Lakukan penjumlahan
  }

  // jika operator adalah -
  else if (op === "-") {
    hasil = a - b; // Lakukan pengurangan
  }

  // jika operator adalah *
  else if (op === "*") {
    hasil = a * b; // Lakukan perkalian
  }

  // jika operator adalah /
  else if (op === "/") {
    // cek apakah pembagi tidak nol
    hasil = b !== 0 ? a / b : "Tidak bisa dibagi nol!";
  }

  // jika operator tidak dikenali
  else {
    hasil = "Operator tidak dikenali!";
  }

  // tampilkan hasil ke elemen HTML dengan id 'output'
  document.getElementById('output').innerText = hasil;
}
