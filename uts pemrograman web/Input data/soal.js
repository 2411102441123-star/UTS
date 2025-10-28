document.getElementById("btn-kirim").addEventListener("click", function() {
  // Ambil nilai dari input
  let nama = document.getElementById("input-nama").value;
  let nim = document.getElementById("input-nim").value;
  let semester = document.getElementById("input-semester").value;
  let prodi = document.getElementById("input-prodi").value;
  let email = document.getElementById("input-email").value;

  // Validasi: cek kalau ada yang kosong
  if (nama === "" || nim === "" || semester === "" || prodi === "" || email === "") {
    alert("Harap isi semua data terlebih dahulu!");
    return;
  }

  // Tampilkan hasil ke bagian bawah
  document.getElementById("out-nama").textContent = nama;
  document.getElementById("out-nim").textContent = nim;
  document.getElementById("out-semester").textContent = semester;
  document.getElementById("out-prodi").textContent = prodi;
  document.getElementById("out-email").textContent = email;
  document.getElementById("out-status").textContent = "Data berhasil ditampilkan!";
});
