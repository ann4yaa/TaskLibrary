<?php
// KUNCI UTAMA: Wajib jalankan session_start() di baris paling pertama file
session_start();

// Jika pengguna belum menginput nama di masuk.php, default namanya menjadi 'Tamu' atau dialihkan
$nama_pengguna = isset($_SESSION['nama_user']) ? $_SESSION['nama_user'] : 'User';
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Web Penyimpan Tugas</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <div class="sidebar">
            <h2><i class="fa-solid fa-heart heartbeat"></i> MyTasks</h2>
            <ul>
                <li><a href="landing.php" class="active"><i class="fa-solid fa-house-chimney"></i> Beranda</a></li>
                <li><a href="tambah.php"><i class="fa-solid fa-square-plus"></i> Tambah Tugas</a></li>
                <li><a href="tentang.php"><i class="fa-solid fa-circle-info"></i> Tentang</a></li>
            </ul>
            <ul class="logout-menu">
                <li><a href="masuk.php" style="background: rgba(255,255,255,0.15);"><i class="fa-solid fa-right-from-bracket"></i> Keluar</a></li>
            </ul>
            <div class="sidebar-decor">
                <div class="clipboard-art"><i class="fa-solid fa-clipboard-list float-animation"></i></div>
            </div>
        </div>

        <div class="main">
            <div class="header-section">
                <h1>Halo, Selamat Datang <?php echo htmlspecialchars($nama_pengguna); ?>! <span class="wave">👋</span></h1>
                <p>Berikut adalah daftar semua tugasmu.</p>
                <a href="tambah.php" class="btn btn-add"><i class="fa-solid fa-plus"></i> Tambah Tugas</a>
            </div>

            <div class="card">
                <h2><i class="fa-solid fa-list-check"></i> Daftar Tugas</h2>
                <table>
                    <thead>
                        <tr>
                            <th style="width: 5%;">No</th>
                            <th style="width: 20%;">Judul Tugas</th>
                            <th style="width: 35%;">Deskripsi</th>
                            <th style="width: 15%;">Deadline</th>
                            <th style="width: 13%;">Status</th>
                            <th style="width: 12%;">Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                    <?php
                    include "koneksi.php";
                    $query = "SELECT * FROM work";
                    $result = mysqli_query($conn, $query);
                    $no = 1;

                    if(mysqli_num_rows($result) > 0){
                        while ($row = mysqli_fetch_assoc($result)){
                            $status_class = "belum";
                            $status_text = "Belum";
                            if(strtolower($row["status"]) == 'proses') { $status_class = "proses"; $status_text = "Proses"; }
                            if(strtolower($row["status"]) == 'selesai') { $status_class = "selesai"; $status_text = "Selesai"; }
                            ?>
                            <tr>
                                <td><?php echo $no++; ?></td>
                                <td class="text-left font-semibold"><?php echo $row["judul"] ?></td>
                                <td class="text-left"><?php echo $row["deskripsi"] ?></td>
                                <td><?php echo $row["deadline"] ?></td>
                                <td><span class="status <?php echo $status_class; ?>"><?php echo $status_text; ?></span></td>
                                <td>
                                    <div class="action-buttons">
                                        <a href="edit.php?id=<?php echo $row["idTugas"]; ?>" class="btn-action edit" title="Edit"><i class="fa-solid fa-pen-to-square"></i></a>
                                        <a href="hapus.php?id=<?php echo $row["idTugas"]; ?>" class="btn-action delete" title="Hapus" onclick="return confirm('Yakin ingin menghapus tugas ini?')"><i class="fa-solid fa-trash-can"></i></a>
                                    </div>
                                </td>
                            </tr>
                            <?php
                        }
                        ?>
                        <tr class="motivasi">
                            <td colspan="6"><i class="fa-solid fa-sparkles"></i> Keep going! You can do it! <i class="fa-solid fa-sparkles"></i></td>
                        </tr>
                        <?php
                    } else {
                        echo "<tr><td colspan='6' class='empty-state'>Tidak ada tugas! 🎉</td></tr>";
                    } 
                    ?>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
    <script src="script.js"></script>
</body>
</html>