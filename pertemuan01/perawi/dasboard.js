

const API = {
  surat: 'https://api.myquran.com/v2/quran/surat/semua',
  juz: 'https://api.myquran.com/v2/quran/juz/semua',
  husna: 'https://api.myquran.com/v2/husna/semua',
  arbain: 'https://api.myquran.com/v2/hadits/arbain/semua'
};

async function fetchJSON(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Gagal fetch ${url}`);
  return res.json();
}


async function loadInfoBox() {
  try {
    const [surat, juz, husna, arbain] = await Promise.all([
      fetchJSON(API.surat),
      fetchJSON(API.juz),
      fetchJSON(API.husna),
      fetchJSON(API.arbain)
    ]);

    document.getElementById('total-surat').textContent =
      surat.data.length;

    document.getElementById('total-juz').textContent =
      juz.data.length;

    document.getElementById('total-husna').textContent =
      husna.data.length;

    document.getElementById('total-arbain').textContent =
      arbain.data.length;

  } catch (err) {
    console.error(err);
  }
}


async function loadTabelHadist() {
  try {
    const result = await fetchJSON(API.arbain);
    const tbody = document.getElementById('tabel-hadist');
    console.log(result);
    
    tbody.innerHTML = '';

    result.data.forEach((item, index) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${index + 1}</td>
        <td>${item.name}</td>
        <td>${item.slug}</td>
        <td>${item.total}</td>
        <td>
          <button class="btn btn-sm btn-primary">
            masyhur
          </button>
        </td>
      `;
      tbody.appendChild(tr);
    });


  } catch (err) {
    console.error(err);
  }
}


document.addEventListener('DOMContentLoaded', () => {
  loadInfoBox();
  loadTabelHadist();
});
