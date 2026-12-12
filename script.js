
function formatRupiah(angka) {
    return "Rp " + angka.toLocaleString("id-ID");
}

function hitungTotal() {
    const baris = document.querySelectorAll("#tabelBarang tr");
    let grandTotal = 0;

    baris.forEach(row => {
        const jumlah = Number(row.querySelector(".jumlah").value) || 0;

        const hargaInput = row.querySelector(".harga");
        const harga = Number(hargaInput.value.replace(/\D/g, "")) || 0;

        const total = jumlah * harga;

        row.querySelector(".total").textContent = formatRupiah(total);

        grandTotal += total;
    });

    document.getElementById("grandTotal").textContent =
        formatRupiah(grandTotal);
}

// Format angka saat diketik
document.getElementById("tabelBarang").addEventListener("input", function(e) {
    if (e.target.classList.contains("harga")) {
        let angka = e.target.value.replace(/\D/g, "");

        e.target.value = angka
            ? Number(angka).toLocaleString("id-ID")
            : "";
    }

    hitungTotal();
});

function tambahBaris() {
    const tbody = document.getElementById("tabelBarang");
    const nomor = tbody.rows.length + 1;

    const row = tbody.insertRow();

    row.innerHTML = `
        <td>${nomor}</td>
        <td><input type="text" placeholder="Nama barang"></td>
        <td><input type="number" min="0" placeholder="Jumlah" class="jumlah"></td>
        <td><input type="text" placeholder="Harga" class="harga" inputmode="numeric"></td>
        <td class="total">Rp 0</td>
    `;
}

function resetTabel() {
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

    hitungTotal();
}
