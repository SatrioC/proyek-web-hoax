// Pencarian Berita Sederhana
function cariBerita() {
    var input = document.getElementById("inputCari").value.toLowerCase();
    var baris = document.getElementsByClassName("berita-row");

    for (var i = 0; i < baris.length; i++) {
        var teks = baris[i].innerText.toLowerCase();
        if (teks.includes(input)) {
            baris[i].style.display = "";
        } else {
            baris[i].style.display = "none";
        }
    }
}
