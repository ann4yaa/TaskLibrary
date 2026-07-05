<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Tentang Aplikasi - MyTasks</title>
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
            <li><a href="tentang.php" class="active"><i class="fa-solid fa-circle-info"></i> Tentang</a></li>
        </ul>
        <div class="sidebar-decor">
            <div class="clipboard-art"><i class="fa-solid fa-clipboard-list"></i></div>
        </div>
    </div>

    <div class="main form-page-container">
        <div class="card form-card about-card">
            <h2 class="form-title"><i class="fa-solid fa-feather-pointed"></i> Di Balik MyTasks</h2>
            
            <div class="about-content">
                <div class="app-logo-area">
                    <i class="fa-solid fa-wand-magic-sparkles"></i>
                </div>
                <h3>Elegansi dalam Manajemen Tugas</h3>
                <p class="subtitle">Ruang tenang untuk menata produktivitas harianmu dengan penuh cinta</p>
                
                <div class="purpose-section">
                    <div class="purpose-item">
                        <div class="purpose-icon">
                            <i class="fa-solid fa-compass"></i>
                        </div>
                        <div class="purpose-text">
                            <h4>Mengapa MyTasks Diciptakan?</h4>
                            <p>Dibuat untuk mengubah tumpukan tugas yang membingungkan menjadi sebuah alur kerja yang teratur, bersih, dan menyenangkan untuk dipandang.</p>
                        </div>
                    </div>

                    <div class="purpose-item">
                        <div class="purpose-icon">
                            <i class="fa-solid fa-bullseye"></i>
                        </div>
                        <div class="purpose-text">
                            <h4>Agar Apa Aplikasi Ini Ada?</h4>
                            <p>Agar setiap individu memiliki ruang personal yang bebas dari stres visual; membantu melacak batas waktu (deadline) dengan presisi, serta merayakan setiap proses penyelesaian tugas kecil maupun besar.</p>
                        </div>
                    </div>
                </div>

                <div class="about-footer">
                    <p>“Selesaikan tugasmu satu demi satu, dan biarkan harimu berjalan lebih ringan” 💖</p>
                </div>
            </div>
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