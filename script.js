
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycby1O-5uUZAQkBLrNQM-Zz7JZTuVGh-AXNnf1yKG6lzW0dAyUFKxBkx4HT6cz-ACYWzz/exec";

function hitungTotal() {
    const baris = document.querySelectorAll("#tabelBarang tr");
    let grandTotal = 0;

    baris.forEach(row => {
        const jumlah = Number(row.querySelector(".jumlah").value) || 0;
        const harga = Number(row.querySelector(".harga").value) || 0;
        const total = jumlah * harga;

        row.querySelector(".total").textContent =
            "Rp " + total.toLocaleString("id-ID");

        grandTotal += total;
    });

    document.getElementById("grandTotal").textContent =
        "Rp " + grandTotal.toLocaleString("id-ID");
}

function tambahBaris() {
    const tbody = document.getElementById("tabelBarang");
    const nomor = tbody.rows.length + 1;
    const row = tbody.insertRow();

    row.innerHTML = `
        <td>${nomor}</td>
        <td><input type="text" name="nama_barang[]" placeholder="Nama barang" required></td>
        <td><input type="number" name="jumlah[]" min="0" class="jumlah" required></td>
        <td><input type="number" name="harga[]" min="0" class="harga" required></td>
        <td class="total">Rp 0</td>
    `;
}

function resetTabel() {
    const tbody = document.getElementById("tabelBarang");

    tbody.innerHTML = `
        <tr>
            <td>1</td>
            <td><input type="text" name="nama_barang[]" placeholder="Nama barang" required></td>
            <td><input type="number" name="jumlah[]" min="0" class="jumlah" required></td>
            <td><input type="number" name="harga[]" min="0" class="harga" required></td>
            <td class="total">Rp 0</td>
        </tr>
    `;

    hitungTotal();
}

async function simpanData(event) {
    event.preventDefault();

    const form = event.target;

    if (!form.reportValidity()) return;

    const tombol = form.querySelector(".save");
    tombol.disabled = true;
    tombol.textContent = "Menyimpan...";

    const data = new URLSearchParams();

    document.querySelectorAll("#tabelBarang tr").forEach(row => {
        data.append("nama_barang[]", row.querySelector('[name="nama_barang[]"]').value);
        data.append("jumlah[]", row.querySelector(".jumlah").value);
        data.append("harga[]", row.querySelector(".harga").value);
    });

    try {
       const response = await fetch(GOOGLE_SCRIPT_URL, {
    method: "POST",
    body: data
});

const hasil = await response.text();

if (hasil.trim() !== "BERHASIL") {
    throw new Error(hasil);
}

alert("Data berhasil disimpan ke Google Sheets!");
resetTabel();

    } catch (error) {
        alert("Gagal mengirim data. Periksa koneksi internet dan URL Apps Script.");
        console.error(error);
    } finally {
        tombol.disabled = false;
        tombol.textContent = "Simpan Data";
    }
}

document.getElementById("tabelBarang")
    .addEventListener("input", hitungTotal);

document.querySelector("form")
    .addEventListener("submit", simpanData);
