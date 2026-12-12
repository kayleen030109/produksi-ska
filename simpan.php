
<?php

include "koneksi.php";

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    exit("Akses tidak valid.");
}

$nama = $_POST["nama_barang"] ?? [];
$jumlah = $_POST["jumlah"] ?? [];
$harga = $_POST["harga"] ?? [];

$stmt = mysqli_prepare(
    $conn,
    "INSERT INTO produksi
    (nama_barang, jumlah, harga, total)
    VALUES (?, ?, ?, ?)"
);

if (!$stmt) {
    die("Query error: " . mysqli_error($conn));
}

$berhasil = 0;

for ($i = 0; $i < count($nama); $i++) {

    $namaBarang = trim($nama[$i]);
    $jml = (int) $jumlah[$i];
    $hrg = (int) $harga[$i];

    if ($namaBarang === "" || $jml < 0 || $hrg < 0) {
        continue;
    }

    $total = $jml * $hrg;

    mysqli_stmt_bind_param(
        $stmt,
        "siii",
        $namaBarang,
        $jml,
        $hrg,
        $total
    );

    if (!mysqli_stmt_execute($stmt)) {
        die("Gagal menyimpan: " .
            mysqli_stmt_error($stmt));
    }

    $berhasil++;
}

mysqli_stmt_close($stmt);

if ($berhasil > 0) {
    echo "Data berhasil disimpan!";
} else {
    echo "Tidak ada data yang berhasil disimpan.";
}

mysqli_close($conn);

?>
