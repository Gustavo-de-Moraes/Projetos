

const carousel = document.querySelector(".carousel");
const imagens = document.querySelectorAll(".carousel img");

const prev = document.getElementById("prev");
const next = document.getElementById("next");

let indiceAtual = 0;

function atualizarCarrossel() {

    const container = document.querySelector(".imagem-conteiner");

    const larguraContainer = container.clientWidth;
    const larguraImagem = imagens[0].offsetWidth;

    const estilo = getComputedStyle(carousel);
    const espacamento = parseFloat(estilo.gap) || 0;

    const deslocamento =
        (larguraImagem + espacamento) * indiceAtual
        - (larguraContainer - larguraImagem) / 2;

    carousel.style.transform = `translateX(-${deslocamento}px)`;
}

// Avançar imagem
next.addEventListener("click", () => {

    indiceAtual++;

    if (indiceAtual >= imagens.length) {
        indiceAtual = 0;
    }

    atualizarCarrossel();

});

// Voltar imagem
prev.addEventListener("click", () => {

    indiceAtual--;

    if (indiceAtual < 0) {
        indiceAtual = imagens.length - 1;
    }

    atualizarCarrossel();

});

// Centralizar primeira imagem ao carregar
window.addEventListener("load", atualizarCarrossel);

window.addEventListener("resize", atualizarCarrossel);

const swiper = new Swiper('.product-swiper', {

            slidesPerView: 1,
            spaceBetween: 30,

            loop: true,

            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },

            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },

            keyboard: {
                enabled: true,
            },

            grabCursor: true,

        });


/*
const menuToggle = document.getElementById("menu-toggle");
const menu = document.getElementById("menu");

menuToggle.addEventListener("click", () => {

    menu.classList.toggle("active");

    menuToggle.classList.toggle("active");

    const aberto = menu.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", aberto);

    menuToggle.setAttribute(
        "aria-label",
        aberto ? "Fechar menu" : "Abrir menu"
    );

});
*/


const menuToggle = document.getElementById("menu-toggle");
const menu = document.getElementById("menu");

if (menuToggle && menu) {

    menuToggle.addEventListener("click", () => {

        menu.classList.toggle("active");
        menuToggle.classList.toggle("active");

        const aberto = menu.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", aberto);

        menuToggle.setAttribute(
            "aria-label",
            aberto ? "Fechar menu" : "Abrir menu"
        );

    });

    // Fechar ao clicar em um link
    menu.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            menu.classList.remove("active");
            menuToggle.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Abrir menu");

        });

    });

}
