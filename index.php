<?php
// 1. KUNCI UTAMA: Memulai session PHP di bagian paling atas file
session_start();

if (isset($_POST['masuk'])) {
    $nama_input = $_POST['username'];
    
    if (!empty($nama_input)) {
        // 2. Menyimpan nama yang di-input ke dalam memori session
        $_SESSION['nama_user'] = $nama_input;
        
        // 3. Alihkan halaman langsung ke beranda/landing
        header("Location: landing.php");
        exit();
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Masuk - MyTasks</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="stylesheet" href="style.css">
</head>
<body>
<div class="container login-page-container">
    <div class="card form-card login-card">
        <div class="login-header">
            <div class="app-logo-area">
                <i class="fa-solid fa-heart heartbeat"></i>
            </div>
            <h3>Selamat Datang di MyTasks</h3>
            <p class="subtitle">Silakan masukkan nama Anda untuk memulai manajemen tugas</p>
        </div>
        
        <form action="" method="POST">
            <div class="form-group">
                <label><i class="fa-solid fa-user"></i> Nama Pengguna</label>
                <input type="text" name="username" class="form-control" placeholder="Contoh: Yaya" required autocomplete="off">
            </div>
            
            <div class="form-actions login-actions">
                <button type="submit" name="masuk" class="btn btn-save btn-block">
                    Masuk ke MyTasks <i class="fa-solid fa-arrow-right-to-bracket"></i>
                </button>
            </div>
        </form>
    </div>
</div>
<script src="script.js"></script>
</body>
</html>