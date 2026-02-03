function criarAzul() {
    const quadrado = document.createElement("div");
    quadrado.classList.add("quadrado", "azul");
    document.body.appendChild(quadrado);
}

function criarVermelho() {
    const quadrado = document.createElement("div");
    quadrado.classList.add("quadrado", "vermelho");
    document.body.appendChild(quadrado);
}
