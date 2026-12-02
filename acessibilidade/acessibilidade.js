const btnvoltar = document.getElementById("btn-voltar");
let indiceAtual = 0;

function mudarSlide(direcao) {
    const slides = document.getElementById('slides');
    if (!slides || slides.children.length === 0) return;

    const totalSlides = slides.children.length;
    indiceAtual += direcao;

    if (indiceAtual >= totalSlides) indiceAtual = 0;
    if (indiceAtual < 0) indiceAtual = totalSlides - 1;

    slides.style.transform = `translateX(-${indiceAtual * 100}%)`;
}

// Navegação pelas setas do teclado (acessibilidade)
document.addEventListener('keydown', (evento) => {
    if (evento.key === 'ArrowLeft') mudarSlide(-1);
    if (evento.key === 'ArrowRight') mudarSlide(1);
});

if (btnvoltar) {
    btnvoltar.addEventListener("click", () => {
        window.location.href="../index.html";
        // Lógica para voltar
    });
}

const botaoModoEscuro = document.getElementById("btn-modo-escuro");
const pagina = document.querySelector(".pagina");

botaoModoEscuro.addEventListener("click", () => {
    const modoEscuroAtivo = pagina.classList.toggle("modo-escuro");
    botaoModoEscuro.setAttribute("aria-pressed", String(modoEscuroAtivo));
});