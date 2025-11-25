function showSlides() {
    let slides = document.querySelectorAll(".slide");
    slides.forEach(s => s.classList.remove("active"));
    slides[index].classList.add("active");

    index = (index + 1) % slides.length;
}
setInterval(showSlides, 4000);

// LOAD BERITA
fetch("data/berita.json")
    .then(res => res.json())
    .then(data => {
        let container = document.getElementById("news-list");

        data.forEach(b => {
            container.innerHTML += `
                <div class="news-card">
                    <img src="${b.img}">
                    <div class="info">
                        <h3>${b.judul}</h3>
                        <p>${b.ringkas}</p>
                        <a href="detail.html?id=${b.id}">Baca Selengkapnya</a>
                    </div>
                </div>
            `;
        });
    });