
const STORAGE_KEY = "dataProduksiSKA";

function formatRupiah(angka) {
    return "Rp " + angka.toLocaleString("id-ID");
}

// Menghitung total harga
function hitungTotal() {
    const baris = document.querySelectorAll("#tabelBarang tr");
    let grandTotal = 0;

    baris.forEach(row => {
        const jumlah = Number(row.querySelector(".jumlah").value) || 0;
        const harga = Number(
            row.querySelector(".harga").value.replace(/\D/g, "")
        ) || 0;

        const total = jumlah * harga;

        row.querySelector(".total").textContent = formatRupiah(total);
        grandTotal += total;
    });

    document.getElementById("grandTotal").textContent =
        formatRupiah(grandTotal);
}

// Menomori ulang tabel
function nomorBaris() {
    document.querySelectorAll("#tabelBarang tr").forEach((row, index) => {
        row.cells[0].textContent = index + 1;
    });
}

// Menambah barang
function tambahBaris() {
    const tbody = document.getElementById("tabelBarang");
    const row = tbody.insertRow();

    row.innerHTML = `
        <td></td>
        <td><input type="text" placeholder="Nama barang"></td>
        <td><input type="number" min="0" placeholder="Jumlah" class="jumlah"></td>
        <td><input type="text" placeholder="Harga" class="harga" inputmode="numeric"></td>
        <td class="total">Rp 0</td>
    `;

    nomorBaris();
}

// Simpan data ke browser
function simpanData() {
    const baris = document.querySelectorAll("#tabelBarang tr");

    const data = Array.from(baris).map(row => ({
        nama: row.cells[1].querySelector("input").value,
        jumlah: row.querySelector(".jumlah").value,
        harga: row.querySelector(".harga").value
    }));

    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));

    alert("Data produksi berhasil disimpan!");
}

// Memuat data yang tersimpan
function muatData() {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY));

    if (!data) {
        alert("Belum ada data yang tersimpan!");
        return;
    }

    const tbody = document.getElementById("tabelBarang");
    tbody.innerHTML = "";

    data.forEach(item => {
        const row = tbody.insertRow();

        row.innerHTML = `
            <td></td>
            <td><input type="text" placeholder="Nama barang"></td>
            <td><input type="number" min="0" placeholder="Jumlah" class="jumlah"></td>
            <td><input type="text" placeholder="Harga" class="harga" inputmode="numeric"></td>
            <td class="total">Rp 0</td>
        `;

        row.cells[1].querySelector("input").value = item.nama;
        row.querySelector(".jumlah").value = item.jumlah;
        row.querySelector(".harga").value = item.harga;
    });

    nomorBaris();
    hitungTotal();

    alert("Data berhasil dimuat!");
}

// Format harga dan hitung otomatis
document.getElementById("tabelBarang").addEventListener("input", function(e) {
    if (e.target.classList.contains("harga")) {
        let angka = e.target.value.replace(/\D/g, "");

        e.target.value = angka
            ? Number(angka).toLocaleString("id-ID")
            : "";
    }

    hitungTotal();
});

// Reset data
function resetTabel() {
    if (!confirm("Yakin ingin menghapus seluruh data?")) return;

    const tbody = document.getElementById("tabelBarang");

    tbody.innerHTML = `
        <tr>
            <td>1</td>
            <td><input type="text" placeholder="Nama barang"></td>
            <td><input type="number" min="0" placeholder="Jumlah" class="jumlah"></td>
            <td><input type="text" placeholder="Harga" class="harga" inputmode="numeric"></td>
            <td class="total">Rp 0</td>
        </tr>
    `;

    localStorage.removeItem(STORAGE_KEY);
    hitungTotal();
}

// Hitung total saat halaman dibuka
window.addEventListener("DOMContentLoaded", hitungTotal);
