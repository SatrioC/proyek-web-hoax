// Notifikasi & Validasi Form Laporan
function kirimLaporan() {
    var nama = document.getElementById("nama").value;
    var pesan = document.getElementById("pesan").value;

    if (nama == "" || pesan == "") {
        alert("Silakan lengkapi nama dan isi kabar terlebih dahulu!");
    } else {
        alert("Terima kasih " + nama + ", laporan informasi Anda berhasil dikirim!");
        document.getElementById("formLapor").reset();
    }
}
