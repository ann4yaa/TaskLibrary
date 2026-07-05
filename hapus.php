<?php
include "koneksi.php";

if(isset($_GET['id'])){
    $id = $_GET['id'];
    $sql = "DELETE FROM work WHERE idTugas='$id'";
    $result = mysqli_query($conn, $sql);

    if($result){
        echo "<script>alert('Tugas berhasil dihapus!');window.location='landing.php';</script>";
    } else {
        echo "<script>alert('Gagal menghapus tugas!')</script>";
    }
}
?>