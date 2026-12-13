
/* =================================
   PRODUKSI SKA
   JAVASCRIPT UTAMA
================================= */

// GANTI DENGAN URL WEB APP GOOGLE APPS SCRIPT
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycby1O-5uUZAQkBLrNQM-Zz7JZTuVGh-AXNnf1yKG6lzW0dAyUFKxBkx4HT6cz-ACYWzz/exec";


/* =================================
   FORMAT RUPIAH
================================= */

function formatRupiah(angka) {
    return "Rp " + Number(angka).toLocaleString("id-ID");
}


/* =================================
   HITUNG TOTAL
================================= */

function hitungTotal() {
    const tabel = document.getElementById("tabelBarang");

    if (!tabel) return;

    let grandTotal = 0;

    tabel.querySelectorAll("tr").forEach(row => {
        const jumlahInput = row.querySelector(".jumlah");
        const hargaInput = row.querySelector(".harga");
        const totalCell = row.querySelector(".total");

        if (!jumlahInput || !hargaInput || !totalCell) return;

        const jumlah = Number(jumlahInput.value) || 0;
        const harga = Number(hargaInput.value) || 0;

        const total = jumlah * harga;

        totalCell.textContent = formatRupiah(total);

        grandTotal += total;
    });

    const hasil = document.getElementById("grandTotal");

    if (hasil) {
        hasil.textContent = formatRupiah(grandTotal);
    }
}


/* =================================
   TAMBAH BARIS
================================= */

function tambahBaris() {
    const tabel = document.getElementById("tabelBarang");

    if (!tabel) return;

    const nomor = tabel.rows.length + 1;
    const row = tabel.insertRow();

    row.innerHTML = `
        <td>${nomor}</td>

        <td>
            <input
                type="text"
                name="nama_barang[]"
                placeholder="Nama barang"
                required
            >
        </td>

        <td>
            <input
                type="number"
                name="jumlah[]"
                class="jumlah"
                min="1"
                placeholder="Jumlah"
                required
            >
        </td>

        <td>
            <input
                type="number"
                name="harga[]"
                class="harga"
                min="0"
                placeholder="Harga"
                required
            >
        </td>

        <td class="total">Rp 0</td>

        <td>
            <button type="button"
                onclick="hapusBaris(this)">
                Hapus
            </button>
        </td>
    `;

    hitungTotal();
}


/* =================================
   HAPUS BARIS
================================= */

function hapusBaris(tombol) {
    const tabel = document.getElementById("tabelBarang");

    if (!tabel || tabel.rows.length <= 1) {
        alert("Minimal harus ada satu baris barang.");
        return;
    }

    tombol.closest("tr").remove();

    nomorUlang();
    hitungTotal();
}


/* =================================
   NOMOR URUT
================================= */

function nomorUlang() {
    const tabel = document.getElementById("tabelBarang");

    Array.from(tabel.rows).forEach((row, index) => {
        row.cells[0].textContent = index + 1;
    });
}


/* =================================
   RESET TABEL
================================= */

function resetTabel() {
    const tabel = document.getElementById("tabelBarang");

    if (!tabel) return;

    if (!confirm("Yakin ingin menghapus semua input?")) {
        return;
    }

    tabel.innerHTML = `
        <tr>
            <td>1</td>

            <td>
                <input
                    type="text"
                    name="nama_barang[]"
                    placeholder="Nama barang"
                    required
                >
            </td>

            <td>
                <input
                    type="number"
                    name="jumlah[]"
                    class="jumlah"
                    min="1"
                    placeholder="Jumlah"
                    required
                >
            </td>

            <td>
                <input
                    type="number"
                    name="harga[]"
                    class="harga"
                    min="0"
                    placeholder="Harga"
                    required
                >
            </td>

            <td class="total">Rp 0</td>
        </tr>
    `;

    hitungTotal();
}


/* =================================
   SIMPAN KE GOOGLE SHEETS
================================= */

async function simpanData(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const tombol = form.querySelector(".save");
    const tabel = document.getElementById("tabelBarang");

    if (!form.reportValidity()) return;

    if (!GOOGLE_SCRIPT_URL.endsWith("/exec")) {
        alert("URL Google Apps Script belum dipasang dengan benar.");
        return;
    }

    const items = [];

    for (const row of tabel.querySelectorAll("tr")) {
        const nama = row.querySelector('[name="nama_barang[]"]')?.value.trim();
        const jumlah = Number(row.querySelector(".jumlah")?.value);
        const harga = Number(row.querySelector(".harga")?.value);

        if (!nama || !Number.isFinite(jumlah) ||
            !Number.isFinite(harga) || jumlah <= 0 || harga < 0) {
            alert("Periksa kembali nama barang, jumlah, dan harga.");
            return;
        }

        items.push({
            nama: nama,
            jumlah: jumlah,
            harga: harga
        });
    }

    if (items.length === 0) {
        alert("Belum ada barang yang diinput.");
        return;
    }

    tombol.disabled = true;
    tombol.textContent = "Mengirim...";

    try {
        await fetch(GOOGLE_SCRIPT_URL, {
            method: "POST",
            mode: "no-cors",
            headers: {
                "Content-Type": "text/plain;charset=utf-8"
            },
            body: JSON.stringify({
                items: items
            })
        });

        alert(
            "Permintaan pengiriman sudah dilakukan. " +
            "Silakan cek Google Sheets untuk memastikan data tersimpan."
        );

    } catch (error) {
        console.error("Kesalahan:", error);
        alert("Pengiriman gagal. Periksa koneksi internet dan URL Apps Script.");

    } finally {
        tombol.disabled = false;
        tombol.textContent = "Simpan Data";
    }
}


/* =================================
   CETAK DATA
================================= */

function cetakData() {
    window.print();
}


/* =================================
   AKTIFKAN SEMUA FITUR
================================= */

document.addEventListener("DOMContentLoaded", function () {

    const tabel = document.getElementById("tabelBarang");
    const form = document.getElementById("formProduksi");

    if (tabel) {
        tabel.addEventListener("input", hitungTotal);
    }

    if (form) {
        form.addEventListener("submit", simpanData);
    }

    hitungTotal();

    console.log("Produksi SKA JavaScript aktif!");
});
