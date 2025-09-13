// Sambutan di Home
const name = prompt("Masukkan nama kamu:", "Nurul");
const greetingEl = document.getElementById("greeting");
if(greetingEl) greetingEl.textContent = `Hi ${name}, Welcome To Website`;

// Tampilkan waktu sekarang
const currentTimeEl = document.getElementById("current-time");
if(currentTimeEl) currentTimeEl.textContent = new Date().toLocaleString();

// Validasi form Message Us
const form = document.querySelector("form");
if(form){
  form.addEventListener("submit", function(e){
    e.preventDefault();
    const nama = form.nama.value;
    const tanggal = form.tanggal.value;
    const gender = form.gender.value;
    const pesan = form.pesan.value;

    if(!nama || !tanggal || !gender || !pesan){
      alert("Semua field harus diisi!");
      return;
    }

    const infoCard = document.querySelector(".info-card");
    infoCard.innerHTML = `
      <p><strong>Current time :</strong> ${new Date().toLocaleString()}</p>
      <p><strong>Nama :</strong> ${nama}</p>
      <p><strong>Tanggal Lahir :</strong> ${tanggal}</p>
      <p><strong>Jenis Kelamin :</strong> ${gender}</p>
      <p><strong>Pesan :</strong> ${pesan}</p>
    `;

    alert("Form berhasil disubmit!");
  });
}
