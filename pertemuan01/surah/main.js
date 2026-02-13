const API_SURAT = 'https://api.myquran.com/v2/quran/surat/semua';

async function fetchJSON(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error('Gagal mengambil data');
  return res.json();
}

async function loadSurat() {
  try {
    const result = await fetchJSON(API_SURAT);
    const tbody = document.getElementById('data-surat');
    tbody.innerHTML = '';

   
    const surat10 = result.data.slice(0, 10);

    surat10.forEach((surat, index) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${index + 1}</td>
        <td>${surat.name_id}</td>
        <td>${surat.name_long}</td>
        <td>${surat.translation_id}</td>
        <td>${surat.number_of_verses}</td>
      `;
      tbody.appendChild(tr);
    });

  } catch (error) {
    console.error(error);
  }
}

document.addEventListener('DOMContentLoaded', loadSurat);
