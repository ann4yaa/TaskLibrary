<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);

include "koneksi.php";
if (isset($_POST['submit'])) {
    $judul = $_POST['judul'];
    $deskripsi = $_POST['deskripsi'];
    $deadline = $_POST['deadline'];
    $status = $_POST['status'];

    $sql = "INSERT INTO work (judul, deskripsi, deadline, status)
VALUES ('$judul', '$deskripsi', '$deadline', '$status')";
    $result = mysqli_query($conn, $sql);

    if($result){
        header("Location: landing.php");
    } else {
        echo "<script> alert('Gagal menambahkan tugas!')</script>";
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Tambah Tugas</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel='stylesheet' href='style.css'>
</head>
<body>

<div class="container">
    <div class="sidebar">
        <h2><i class="fa-solid fa-heart heartbeat"></i> MyTasks</h2>
        <ul>
            <li><a href="landing.php"><i class="fa-solid fa-house-chimney"></i> Beranda</a></li>
            <li><a href="tambah.php" class="active"><i class="fa-solid fa-square-plus"></i> Tambah Tugas</a></li>
            <li><a href="tentang.php"><i class="fa-solid fa-circle-info"></i> Tentang</a></li>
        </ul>
        <div class="sidebar-decor">
            <div class="clipboard-art"><i class="fa-solid fa-clipboard-list float-animation"></i></div>
        </div>
    </div>

    <div class="main form-page-container">
        <div class="card">
            <h2 class="form-title"><i class="fa-solid fa-clipboard-question"></i> Tambah Tugas Baru</h2>
            <form action="" method="POST">
                <div class="form-group">
                    <label>Judul Tugas</label>
                    <input type="text" name="judul" class="form-control" placeholder="Masukkan judul tugas" required>
                </div>
                <div class="form-group">
                    <label>Deskripsi</label>
                    <textarea name="deskripsi" class="form-control text-area-fixed" placeholder="Masukkan deskripsi tugas" required></textarea>
                </div>
                <div class="form-group-row">
                    <div class="form-group split">
                        <label>Deadline</label>
                        <input type="date" name="deadline" class="form-control" required>
                    </div>
                    <div class="form-group split">
                        <label>Status</label>
                        <select name="status" class="form-control" required>
                            <option value="Belum">Belum</option>
                            <option value="Proses">Proses</option>
                            <option value="Selesai">Selesai</option>
                        </select>
                    </div>
                </div>
                <div class="form-actions">
                    <a href="landing.php" class="btn btn-cancel">Batal</a>
                    <button type="submit" name="submit" class="btn btn-save">Simpan</button>
                </div>
            </form>
        </div>
    </div>
</div>

<script>
    // Efek klik bouncy pada sidebar
    document.querySelectorAll('.sidebar ul li a').forEach(link => {
        link.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => { this.style.transform = 'none'; }, 150);
        });
    });
    </script>
    <script src="script.js"></script>
</body>
</html>