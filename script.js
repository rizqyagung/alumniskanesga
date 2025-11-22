// Data Profil Alumni (Simulasi Database)
const alumniData = [
    { name: 'Ahmad Surya', year: '2020', job: 'Software Engineer', img: 'https://via.placeholder.com/300x200?text=Ahmad' },
    { name: 'Siti Nurhaliza', year: '2019', job: 'Network Admin', img: 'https://via.placeholder.com/300x200?text=Siti' },
    { name: 'Alea Farrel', year: '2025', job: 'Software Engginer', img: 'https://via.placeholder.com/300x200?text=Farrel' },
    // Tambah lebih banyak
];

// Render Profil
function renderProfiles(filter = '', search = '') {
    const grid = document.getElementById('profil-grid');
    grid.innerHTML = '';
    alumniData.filter(a => (filter === '' || a.year === filter) && (search === '' || a.name.toLowerCase().includes(search.toLowerCase()))).forEach(alumni => {
        const card = `
            <div class="col-md-4 mb-4">
                <div class="card profil-card">
                    <img src="${alumni.img}" class="card-img-top" alt="${alumni.name}">
                    <div class="card-body">
                        <h5 class="card-title">${alumni.name}</h5>
                        <p class="card-text">Angkatan ${alumni.year} - ${alumni.job}</p>
                        <a href="#" class="btn btn-primary">Lihat Profil</a>
                    </div>
                </div>
            </div>
        `;
        grid.innerHTML += card;
    });
}
renderProfiles();

// Search dan Filter
document.getElementById('search').addEventListener('input', (e) => renderProfiles(document.getElementById('filter').value, e.target.value));
document.getElementById('filter').addEventListener('change', (e) => renderProfiles(e.target.value, document.getElementById('search').value));

// Fetch Berita dari API (Ganti YOUR_API_KEY dengan key NewsAPI gratis)
async function fetchNews() {
    try {
        const response = await fetch('https://newsapi.org/v2/everything?q=technology&apiKey=YOUR_API_KEY');
        const data = await response.json();
        const container = document.getElementById('news-container');
        data.articles.slice(0, 6).forEach(article => {
            const card = `
                <div class="col-md-4 mb-4">
                    <div class="card">
                        <img src="${article.urlToImage || 'https://via.placeholder.com/300x200?text=News'}" class="card-img-top" alt="News">
                        <div class="card-body">
                            <h5 class="card-title">${article.title}</h5>
                            <p class="card-text">${article.description ? article.description.substring(0, 100) + '...' : ''}</p>
                            <a href="${article.url}" class="btn btn-link">Baca Lebih</a>
                        </div>
                    </div>
                </div>
            `;
            container.innerHTML += card;
        });
    } catch (error) {
        console.error('Error fetching news:', error);
    }
}
fetchNews();

// Modal Galeri
document.querySelectorAll('.gallery-img').forEach(img => {
    img.addEventListener('click', () => {
        document.getElementById('modal-img').src = img.getAttribute('data-src');
    });
});

// Form Kontak dengan Validasi
document.getElementById('contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    if (name && email && message) {
        alert('Pesan terkirim! Terima kasih.');
        // Kirim ke backend (misalnya, EmailJS)
    } else {
        alert('Harap isi semua field.');
    }
});