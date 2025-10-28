// carousel.js
let carouselArr = [];

class Carousel {
    constructor(image, title, url) {
        this.image = image;
        this.title = title;
        this.url = url;
    }

    static currentIndex = 0;
    static array = [];
    static interval = null;

    static Start(array) {
        this.array = array;
        this.ShowImage();

        // Troca automática a cada 2 segundos
        this.interval = setInterval(() => this.Next(), 2000);

        // Eventos dos botões
        const btnPrev = document.getElementById("btn-prev");
        const btnNext = document.getElementById("btn-next");
        if (btnPrev && btnNext) {
            btnPrev.addEventListener("click", () => this.Prev());
            btnNext.addEventListener("click", () => this.Next());
        }
    }

    static ShowImage() {
        const carouselDiv = document.getElementById("carousel");
        const titleDiv = document.getElementById("carousel-title");
        if (!carouselDiv || !titleDiv) return;

        const atual = this.array[this.currentIndex];
        carouselDiv.style.backgroundImage = `url('img/${atual.image}')`;
        carouselDiv.style.backgroundSize = "cover";
        carouselDiv.style.backgroundPosition = "center";
        titleDiv.innerHTML = `<a href="${atual.url}" style="color:#1351d8; text-decoration:none;">${atual.title}</a>`;
    }

    static Next() {
        this.currentIndex = (this.currentIndex + 1) % this.array.length;
        this.ShowImage();
    }

    static Prev() {
        this.currentIndex = (this.currentIndex - 1 + this.array.length) % this.array.length;
        this.ShowImage();
    }
}
