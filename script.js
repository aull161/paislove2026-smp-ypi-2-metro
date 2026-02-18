const canvas = document.getElementById('signaturePad');
const ctx = canvas.getContext('2d');
let drawing = false;

function resizeCanvas() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
}
window.addEventListener('load', resizeCanvas);

function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return { x: clientX - rect.left, y: clientY - rect.top };
}

function startDrawing(e) { drawing = true; const pos = getPos(e); ctx.beginPath(); ctx.moveTo(pos.x, pos.y); }
function draw(e) { if (!drawing) return; const pos = getPos(e); ctx.lineWidth = 2.5; ctx.strokeStyle = '#000'; ctx.lineTo(pos.x, pos.y); ctx.stroke(); }
function stopDrawing() { drawing = false; }

canvas.addEventListener('mousedown', startDrawing);
canvas.addEventListener('mousemove', draw);
canvas.addEventListener('mouseup', stopDrawing);
canvas.addEventListener('touchstart', (e) => { startDrawing(e); e.preventDefault(); }, {passive: false});
canvas.addEventListener('touchmove', (e) => { draw(e); e.preventDefault(); }, {passive: false});
canvas.addEventListener('touchend', stopDrawing);

function clearSign() { ctx.clearRect(0, 0, canvas.width, canvas.height); }

document.getElementById('ramadhanForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const scriptURL = 'https://script.google.com/macros/s/AKfycbzJTw1Wt4ymsvxUFKlUxT_CainxoF3Y9mgUK2jwCXxt9Dj6p64FU4RZZH5V4Jbr_o_b4A/exec';

    const formData = {
        nama: document.getElementById('nama').value,
        kelas: document.getElementById('kelas').value,
        gender: document.getElementById('gender').value,
        hariKe: document.getElementById('hariKe').value,
        puasa: document.getElementById('statusPuasa').value,
        shalat: Array.from(document.querySelectorAll('.shalat-check:checked')).map(cb => cb.nextElementSibling.innerText).join(', '),
        quran: document.getElementById('quranSurah').value,
        ayat: document.getElementById('ayatDari').value + " - " + document.getElementById('ayatSampai').value,
        metode: document.getElementById('metodeNgaji').value,
        kebaikan: document.getElementById('sosial').value,
        penyaji: document.getElementById('penyaji').value,
        tema: document.getElementById('tema').value,
        ringkasan: document.getElementById('ringkasan').value
    };

    const btnSubmit = document.querySelector('.btn-submit-gold');
    btnSubmit.innerText = "MENGIRIM...";
    btnSubmit.disabled = true;

    fetch(scriptURL, { method: 'POST', mode: 'no-cors', body: JSON.stringify(formData) })
    .then(() => { alert('Alhamdulillah! Laporan Berhasil Terkirim.'); location.reload(); })
    .catch(error => { alert('Yah, Error!'); btnSubmit.disabled = false; btnSubmit.innerText = "KIRIM LAPORAN SEKARANG"; });
});