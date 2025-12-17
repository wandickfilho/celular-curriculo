function abrirTela(idTela) {
    const todasTelas = document.querySelectorAll(".screen");
    const telaAlvo = document.getElementById(idTela);

    // Primeiro: esconder todas as outras telas
    todasTelas.forEach(tela => {
        if (tela !== telaAlvo) {
            tela.classList.remove("show");
            tela.classList.add("hide-anim");

            setTimeout(() => {
                tela.classList.add("hidden");
            }, 250);
        }
    });

    // Segundo: mostrar a tela escolhida
    telaAlvo.classList.remove("hidden", "hide-anim");

    // Força reflow — NECESSÁRIO pro CSS reiniciar a animação
    void telaAlvo.offsetWidth;

    // Aplica animação de entrada
    telaAlvo.classList.add("show");
}

function fecharTelas() {
    document.querySelectorAll(".screen").forEach(tela => {
        tela.classList.remove("show");
        tela.classList.add("hide-anim");

        setTimeout(() => {
            tela.classList.add("hidden");
        }, 250);
    });
}
