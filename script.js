const inputNamaHewan = document.querySelector("#input-nama-hewan");
const inputJenisHewan = document.querySelector("#input-jenis-hewan");
const inputUsiaHewan = document.querySelector("#input-usia-hewan");
const inputHobi = document.querySelector("#input-hobi");

const previewNama = document.querySelector("#preview-nama");
const previewJenis = document.querySelector("#preview-jenis");
const previewUsia = document.querySelector("#preview-usia");
const previewHobi = document.querySelector("#preview-hobi");

const defaultNama = "Nama Hewan Di Sini";
const defaultJenis = "-- Jenis Hewan --";
const defaultUsia = "--";
const defaultHobi = "Hobi dan karakteristik hewan peliharaan Anda akan muncul di sini secara real-time.";

inputNamaHewan.addEventListener('input', function() {
    const nilaiInput = inputNamaHewan.value.trim();
    
    previewNama.textContent = nilaiInput === "" ? defaultNama : nilaiInput;
});

inputJenisHewan.addEventListener('input', function() {
    const nilaiInput = inputJenisHewan.value.trim();
    previewJenis.textContent = nilaiInput === "" ? defaultJenis : nilaiInput;
});

inputUsiaHewan.addEventListener('input', function() {
    const nilaiInput = inputUsiaHewan.value.trim();
    previewUsia.textContent = nilaiInput === "" || nilaiInput < 0 ? defaultUsia : nilaiInput;
});

inputHobi.addEventListener('input', function() {
    const nilaiInput = inputHobi.value.trim();
    
    if (nilaiInput === "") {
        previewHobi.innerHTML = defaultHobi;
    } else {
        previewHobi.innerHTML = nilaiInput.replace(/\n/g, '<br>');
    }
});