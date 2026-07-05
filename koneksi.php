<?php

$host = "sql206.infinityfree.com";
$username = "if0_42061742";
$password = "Ann4yaa300409";
$database = "if0_42061742_library";

$conn = mysqli_connect($host, $username, $password, $database);

if (!$conn) {
    echo "Koneksi gagal: ". mysqli_error();
}

date_default_timezone_set('Asia/Jakarta');

?>