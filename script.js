// script.js - Logika Interaksi

// Fungsi saat klik kartu event di halaman Home
function pindahHalaman(namaKonser) {
    // Simpan nama konser sementara (opsional untuk pengembangan lanjut)
    localStorage.setItem('konserPilihan', namaKonser);
    // Pindah ke halaman detail
    window.location.href = 'detail.html';
}

// Logika menghitung jumlah tiket di Halaman Detail
let hargaDasar = 500000;
const inputJumlah = document.getElementById('jumlah');
const textTotal = document.getElementById('totalHarga');
const selectKategori = document.getElementById('kategori');

// Update harga jika kategori berubah
if(selectKategori) {
    selectKategori.addEventListener('change', function() {
        if(this.value === 'Festival') hargaDasar = 500000;
        if(this.value === 'CAT 1') hargaDasar = 650000;
        if(this.value === 'CAT 2') hargaDasar = 400000;
        updateTotal();
    });
}

function tambahTiket() {
    let curr = parseInt(inputJumlah.value);
    if(curr < 5) {
        inputJumlah.value = curr + 1;
        updateTotal();
    }
}

function kurangTiket() {
    let curr = parseInt(inputJumlah.value);
    if(curr > 1) {
        inputJumlah.value = curr - 1;
        updateTotal();
    }
}

function updateTotal() {
    if(inputJumlah) {
        let total = hargaDasar * parseInt(inputJumlah.value);
        // Format Rupiah sederhana
        textTotal.innerText = "Rp " + total.toLocaleString('id-ID');
    }
}

// Fungsi Submit Form (Pura-pura bayar)
function prosesBayar(event) {
    event.preventDefault(); // Mencegah reload halaman
    
    const nama = document.getElementById('nama').value;
    
    // Simpan nama untuk ditampilkan di halaman sukses
    localStorage.setItem('namaPemesan', nama);
    
    // Alert sederhana sebagai feedback
    alert("Memproses pembayaran...");
    
    // Pindah ke halaman sukses
    window.location.href = 'success.html';
}