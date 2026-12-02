// Espera um tempo (em milissegundos). Usada com "await".
function esperar(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Liga uma classe CSS por um tempo (é assim que as animações rodam)
async function animar(elemento, classe, ms) {
  elemento.classList.add(classe);
  await esperar(ms);
  elemento.classList.remove(classe);
}

 const EFEITOS_MAGIA = {
    especial: {
    arquivo: "ataque-especial.png",
    largura: 56,
    altura: 56,
    colunas: 4,
    impacto: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
  },
  agua: {
    arquivo: "agua.png",
    largura: 48,
    altura: 48,
    colunas: 8,
    voo: [0, 1, 2, 3],
    impacto: [4, 5, 6, 7, 8, 9, 10, 11],
  },
  fogo: {
    arquivo: "fogo.png",
    largura: 96,
    altura: 64,
    colunas: 8,
    voo: [0, 1, 2, 3, 4, 5],
    impacto: [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, ],
  },
  raio: {
    arquivo: "raio.png",
    largura: 51,
    altura: 48,
    colunas: 5,
    voo: [0, 5, 7, 8, 9, 10, 11, 12, 13, 15],
    impacto: [4, 3, 1, 2, 14, 16],
  },
  terra: {
    arquivo: "terra.png",
    largura: 128,
    altura: 48,
    colunas: 4,
    noChao: true,
    impacto: [0, 1, 3, 4, 5, 6, 10, 2, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21],
  },
};
async function mostrarEfeitoMagia(elemento) {
  // Busca os dados da magia escolhida, como o arquivo e o tamanho dos quadros.
  // Exemplo: se elemento for "fogo", pega EFEITOS_MAGIA.fogo.
  const dados = EFEITOS_MAGIA[elemento];

  // Cria uma caixa temporária que vai mostrar um sprite por vez.
  const efeito = document.createElement("div");
  efeito.className = "efeito-magia";
  efeito.setAttribute("aria-hidden", "true"); // O efeito é visual e decorativo.
  efeito.style.width = `${dados.largura}px`;
  efeito.style.height = `${dados.altura}px`;
  efeito.style.backgroundImage = `url("../imagens/magias/${dados.arquivo}")`;

  // Mede a posição e o tamanho da cena, do herói e do boss na tela.
  const area = cena.getBoundingClientRect();
  const heroi = spriteJogador.getBoundingClientRect();
  const alvo = spriteBoss.getBoundingClientRect();

  // O projétil sai do lado direito da caixa do herói, um pouco acima dos pés.
  // Subtrair area.left e area.top converte as coordenadas da tela
  // em coordenadas de dentro da cena, onde a caixa do efeito será colocada.
  const inicioX = heroi.right - area.left;
  const inicioY = heroi.bottom - heroi.height * 1.7 - area.top;

  // Na horizontal, o impacto fica no centro da caixa do boss.
  // Na vertical, Terra fica perto dos pés e as outras magias ficam no meio.
  const alvoX = alvo.left + alvo.width / 2 - area.left;
  const alvoY = dados.noChao
    ? alvo.bottom - dados.altura / 2 - area.top
    : alvo.top + alvo.height / 2 - area.top;

  // Move a caixa do efeito para uma posição dentro da cena.
  function posicionar(x, y) {
    efeito.style.left = `${x}px`;
    efeito.style.top = `${y}px`;
  }

  function mostrarQuadro(quadro) {
    // Os quadros começam no índice 0 e são contados da esquerda para a direita.
    // Numa folha com 8 colunas, o quadro 8 fica na coluna 0 da linha 1.
    // O resto da divisão dá a coluna e a divisão arredondada para baixo dá a linha.
    const coluna = quadro % dados.colunas;
    const linha = Math.floor(quadro / dados.colunas);

    // Desloca a folha para a esquerda e para cima até o quadro caber na caixa.
    efeito.style.backgroundPosition =
      `${-coluna * dados.largura}px ${-linha * dados.altura}px`;
  }

  // Coloca o efeito na cena. As magias sem voo já começam no boss.
  posicionar(alvoX, alvoY);
  cena.appendChild(efeito);

  try {
    // Água e Fogo têm quadros de voo. As outras magias pulam esta etapa.
    if (dados.voo) {
      // entries() fornece o índice na sequência e o número do quadro na folha.
      for (const [indice, quadro] of dados.voo.entries()) {
        // O progresso vai de 0, na saída do herói, até 1, na chegada ao boss.
        const progresso = indice / (dados.voo.length - 1);

        // Calcula um ponto entre a saída e o alvo para este quadro do voo.
        posicionar(
          inicioX + (alvoX - inicioX) * progresso,
          inicioY + (alvoY - inicioY) * progresso
        );

        mostrarQuadro(quadro);
        await esperar(100); // Deixa o quadro visível por cerca de 100 ms.
      }
    }

    // Durante o impacto, a caixa fica parada e só os quadros mudam.
    posicionar(alvoX, alvoY);

    for (const quadro of dados.impacto) {
      mostrarQuadro(quadro);
      await esperar(65);
    }
  } finally {
    // Remove a caixa quando a animação acaba, inclusive se ocorrer um erro.
    efeito.remove();
  }
}
/*Gif do boss*/
function mostrarGifBoss(acao) {
  const desenho = document.getElementById("boss-desenho");
  desenho.src = `../imagens/boss/${acao}.gif`;
}

async function tocarGifBoss(acao, duracao) {
  mostrarGifBoss(acao);
  await esperar(duracao);
  mostrarGifBoss("espera");
}
