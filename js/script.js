const tombolFilter = document.querySelectorAll(".filter");
const tombolLevel = document.querySelectorAll(".level-filter");
const kelasCard = document.querySelectorAll(".kelas-card");

let kategoriAktif = "semua";
let levelAktif = "semua";

// fungsi untuk menjalankan filter
function filterKelas() {

    kelasCard.forEach(card => {

        const cocokKategori =
            kategoriAktif === "semua" ||
            card.dataset.kategori === kategoriAktif;

        const cocokLevel =
            levelAktif === "semua" ||
            card.dataset.level === levelAktif;

        if (cocokKategori && cocokLevel) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

}

// filter kategori
tombolFilter.forEach(btn => {

    btn.addEventListener("click", () => {

        kategoriAktif = btn.dataset.filter;

        filterKelas();

    });

});

// filter level
tombolLevel.forEach(btn => {

    btn.addEventListener("click", () => {

        levelAktif = btn.dataset.level;

        filterKelas();

    });

});

//kontak

const formKontak = document.getElementById("formKontak");
const notif = document.getElementById("notif");

formKontak.addEventListener("submit", function(event) {

    event.preventDefault();

    notif.textContent = "✅ Pesan Anda berhasil terkirim!";

});

//login

document.getElementById('formlogin').addEventListener('submit', function (e) {
    e.preventDefault();
    window.location.href = 'index.html';
});
