<?php
include "koneksi.php";
$id = $_GET['id'];
$sql = "SELECT * FROM work WHERE idTugas='$id'";
$result = mysqli_query($conn, $sql);
$row = mysqli_fetch_assoc($result);

if (isset($_POST['submit'])){
    $judul = $_POST['judul'];
    $deskripsi = $_POST['deskripsi'];
    $deadline = $_POST['deadline'];
    $status = $_POST['status'];

    $sql_up = "UPDATE work SET judul='$judul', deskripsi='$deskripsi',
    deadline='$deadline', status='$status' WHERE idTugas='$id'";
    $result = mysqli_query($conn, $sql_up);

    if($result){
        header("Location: landing.php");
    } else {
        echo "<script> alert ('Gagal mengupdate tugas!')</script>";
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Edit Tugas</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="stylesheet" href="style.css">
</head>
<body>
<div class="container">
    <div class="sidebar">
        <h2><i class="fa-solid fa-heart heartbeat"></i> MyTasks</h2>
        <ul>
            <li><a href="landing.php"><i class="fa-solid fa-house-chimney"></i> Beranda</a></li>
            <li><a href="tambah.php"><i class="fa-solid fa-square-plus"></i> Tambah Tugas</a></li>
            <li><a href="tentang.php"><i class="fa-solid fa-circle-info"></i> Tentang</a></li>
        </ul>
        <div class="sidebar-decor">
            <div class="clipboard-art"><i class="fa-solid fa-clipboard-list float-animation"></i></div>
        </div>
    </div>

    <div class="main form-page-container">
        <div class="card">
            <h2 class="form-title"><i class="fa-solid fa-pen-to-square"></i> Edit Tugas</h2>
            <form action="" method="POST">
                <div class="form-group">
                    <label>Judul Tugas</label>
                    <input type="text" name="judul" class="form-control" value="<?php echo $row['judul']; ?>" required>
                </div>
                <div class="form-group">
                    <label>Deskripsi Tugas</label>
                    <textarea name="deskripsi" class="form-control text-area-fixed" required><?php echo $row['deskripsi']; ?></textarea>
                </div>
                <div class="form-group-row">
                    <div class="form-group split">
                        <label>Deadline</label>
                        <input type="date" name="deadline" class="form-control" value="<?php echo $row['deadline']; ?>" required>
                    </div>
                    <div class="form-group split">
                        <label>Status</label>
                        <select name="status" class="form-control" required>
                            <option value="Belum" <?php if($row['status'] == 'Belum') echo 'selected'; ?>>Belum</option>
                            <option value="Proses" <?php if($row['status'] == 'Proses') echo 'selected'; ?>>Proses</option>
                            <option value="Selesai" <?php if($row['status'] == 'Selesai') echo 'selected'; ?>>Selesai</option>
                        </select>
                    </div>
                </div>
                <div class="form-actions">
                    <a href="landing.php" class="btn btn-cancel">Batal</a>
                    <button type="submit" name="submit" class="btn btn-save">Update</button>
                </div>
            </form>
        </div>
    </div>
</div>

<script>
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