const postingan = [
    { id: 1, gambar: "cikatri.jpg", suka: 245, komentar: 32 },
    { id: 2, gambar: "galm.jpg", suka: 312, komentar: 45 },
    { id: 3, gambar: "soft.jpg", suka: 167, komentar: 21 },
    { id: 4, gambar: "creasi.jpeg", suka: 189, komentar: 29 },
    { id: 5, gambar: "pink.jpeg", suka: 217, komentar: 11 }
];

// Ambil elemen grid
const gridPostingan = document.getElementById('gridPostingan');

// Fungsi untuk mengisi grid dengan postingan
function isiGridPostingan() {
    // Kosongkan grid terlebih dahulu
    gridPostingan.innerHTML = '';
    
    // Tambahkan setiap postingan ke grid
    postingan.forEach(posting => {
        // Buat elemen div untuk item postingan
        const itemPostingan = document.createElement('div');
        itemPostingan.className = 'item-postingan';
        
        // Isi konten postingan
        itemPostingan.innerHTML = `
            <img src="${posting.gambar}" alt="Postingan ${posting.id}">
            <div class="overlay-postingan">
                <div class="statistik-postingan">
                    <div class="statistik">
                        <i class="fas fa-heart"></i>
                        <span>${posting.suka}</span>
                    </div>
                    <div class="statistik">
                        <i class="fas fa-comment"></i>
                        <span>${posting.komentar}</span>
                    </div>
                </div>
            </div>
        `;
        
        // Tambahkan ke grid
        gridPostingan.appendChild(itemPostingan);
    });
}

// Fungsi untuk tombol ikuti
document.getElementById('tombolIkuti').addEventListener('click', function() {
    if (this.textContent === 'Ikuti') {
        this.textContent = 'Mengikuti';
        this.classList.remove('utama');
        this.classList.add('ikuti-aktif');
    } else {
        this.textContent = 'Ikuti';
        this.classList.remove('ikuti-aktif');
        this.classList.add('utama');
    }
});

// Fungsi untuk tab
document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Hapus kelas aktif dari semua tab
        document.querySelectorAll('.tab').forEach(t => t.classList.remove('aktif'));
        
        // Tambah kelas aktif ke tab yang diklik
        this.classList.add('aktif');
        
        // Tampilkan konten sesuai tab
        if (this.id === 'tabPostingan') {
            isiGridPostingan();
        } else if (this.id === 'tabReels') {
            gridPostingan.innerHTML = `
                <div style="grid-column: 1 / -1; text-align: center; padding: 50px 20px; color: #8e8e8e;">
                    <i class="fas fa-film" style="font-size: 48px; margin-bottom: 20px; color: #ccc;"></i>
                    <h3>Reels Anda</h3>
                    <p>Video pendek yang Anda buat akan muncul di sini.</p>
                </div>
            `;
        } else if (this.id === 'tabDisimpan') {
            gridPostingan.innerHTML = `
                <div style="grid-column: 1 / -1; text-align: center; padding: 50px 20px; color: #8e8e8e;">
                    <i class="fas fa-bookmark" style="font-size: 48px; margin-bottom: 20px; color: #ccc;"></i>
                    <h3>Postingan Tersimpan</h3>
                    <p>Hanya Anda yang dapat melihat postingan yang disimpan.</p>
                </div>
            `;
        } else if (this.id === 'tabDitandai') {
            gridPostingan.innerHTML = `
                <div style="grid-column: 1 / -1; text-align: center; padding: 50px 20px; color: #8e8e8e;">
                    <i class="fas fa-user-tag" style="font-size: 48px; margin-bottom: 20px; color: #ccc;"></i>
                    <h3>Foto yang Menandai Anda</h3>
                    <p>Foto dan video tempat Anda ditandai akan muncul di sini.</p>
                </div>
            `;
        }
    });
});

// Jalankan ketika halaman dimuat
document.addEventListener('DOMContentLoaded', isiGridPostingan);

// Tambah sedikit CSS untuk tombol ikuti aktif
const style = document.createElement('style');
style.textContent = `
    .ikuti-aktif {
        background-color: #fafafa;
        color: #262626;
        border: 1px solid #dbdbdb;
    }
    
    .ikuti-aktif:hover {
        background-color: #f0f0f0;
    }
`;
document.head.appendChild(style);
