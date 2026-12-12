<?php

$conn = mysqli_connect(
    "localhost",
    "root",
    "",
    "db_produksi_ska",
    3306
);

if (!$conn) {
    die("Koneksi gagal: " . mysqli_connect_error());
}

?>