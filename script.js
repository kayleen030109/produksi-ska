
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
        <td><input type="text" placeholder="Nama barang"></td>
        <td><input type="number" min="0" placeholder="Jumlah" class="jumlah"></td>
        <td><input type="number" min="0" placeholder="Harga" class="harga"></td>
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
            <td><input type="number" min="0" placeholder="Harga" class="harga"></td>
            <td class="total">Rp 0</td>
        </tr>
    `;

    hitungTotal();
}

document.getElementById("tabelBarang").addEventListener("input", hitungTotal);
