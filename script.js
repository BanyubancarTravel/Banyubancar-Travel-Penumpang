// Ganti dengan nomor WhatsApp admin travel.
// Gunakan kode negara 62 tanpa tanda +.
const WHATSAPP_ADMIN = "6282140490944";

const form = document.getElementById("bookingForm");
const tanggalInput = document.getElementById("tanggal");
const nohpInput = document.getElementById("nohp");
const formMessage = document.getElementById("formMessage");

// TANGGAL MINIMAL HARI INI
const today = new Date();

const tahun = today.getFullYear();
const bulan = String(today.getMonth() + 1).padStart(2, "0");
const hari = String(today.getDate()).padStart(2, "0");

tanggalInput.min = `${tahun}-${bulan}-${hari}`;

// VALIDASI NOMOR HP
nohpInput.addEventListener("input", function() {
    this.value = this.value.replace(/[^\d+]/g, "");
    this.setCustomValidity("");
});

// FORMAT TANGGAL
function formatTanggal(tanggal) {
    const [tahun, bulan, hari] = tanggal.split("-");

    const namaBulan = [
        "Januari", "Februari", "Maret",
        "April", "Mei", "Juni",
        "Juli", "Agustus", "September",
        "Oktober", "November", "Desember"
    ];

    return `${hari} ${namaBulan[Number(bulan) - 1]} ${tahun}`;
}

// KIRIM PEMESANAN
form.addEventListener("submit", function(event) {
    event.preventDefault();

    formMessage.textContent = "";

    const nama = document.getElementById("nama").value.trim();
    const nohp = nohpInput.value.trim();
    const tanggal = tanggalInput.value;
    const jadwal = document.getElementById("jadwal").value;

    const penjemputan = document
        .getElementById("penjemputan").value.trim();

    const tujuan = document
        .getElementById("tujuan").value.trim();

    const penumpang = document
        .getElementById("penumpang").value;

    // Periksa nomor HP
    const polaHP = /^(08\d{8,11}|\+?628\d{8,11})$/;

    if (!polaHP.test(nohp)) {
        nohpInput.setCustomValidity(
            "Masukkan nomor HP yang valid."
        );
        nohpInput.reportValidity();
        return;
    }

    if (!nama || !penjemputan || !tujuan) {
        formMessage.textContent =
            "Nama dan alamat tidak boleh kosong.";
        return;
    }

    // Periksa nomor admin
    if (!/^62\d{8,13}$/.test(WHATSAPP_ADMIN)) {
        formMessage.textContent =
            "Nomor WhatsApp admin belum diatur.";
        return;
    }

    // FORMAT PESAN WHATSAPP
    const pesan =
        `Tanggal : ${formatTanggal(tanggal)}
Rute & Waktu : ${jadwal}

Nama : ${nama}
No HP : ${nohp}

Alamat Penjemputan : ${penjemputan}

Alamat Tujuan : ${tujuan}

Jumlah Penumpang : ${penumpang}`;

    const url =
        `https://wa.me/${WHATSAPP_ADMIN}?text=${encodeURIComponent(pesan)}`;

    // Buka WhatsApp
    window.location.href = url;
});