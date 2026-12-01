const btnMenu = document.getElementById("btnMenu");
const menuPrincipal = document.getElementById("menuPrincipal");

btnMenu.addEventListener("click", () => {
  const aberto = menuPrincipal.classList.toggle("aberto");
  btnMenu.setAttribute("aria-expanded", aberto);
});

// Pesquisa de livros (filtra os destaques e também permite encomendar qualquer outro livro)
const campoBusca = document.getElementById("campoBusca");
const btnBuscar = document.getElementById("btnBuscar");
const resultadoBusca = document.getElementById("resultadoBusca");
const cardsLivros = document.querySelectorAll(".card-livro");
const campoLivro = document.getElementById("livro");

function buscarLivros() {
  const termo = campoBusca.value.trim().toLowerCase();

  if (!termo) {
    cardsLivros.forEach((card) => {
      card.style.display = "flex";
    });
    resultadoBusca.innerHTML = "";
    return;
  }

  let encontrados = 0;

  cardsLivros.forEach((card) => {
    const textoCard = card.textContent.toLowerCase();
    if (textoCard.includes(termo)) {
      card.style.display = "flex";
      encontrados++;
    } else {
      card.style.display = "none";
    }
  });

  if (encontrados > 0) {
    resultadoBusca.textContent = `Encontramos ${encontrados} destaque(s) com "${campoBusca.value.trim()}".`;
  } else {
    resultadoBusca.innerHTML = `"${campoBusca.value.trim()}" não está nos destaques agora. <a href="#reserva" id="linkEncomendaBusca">Clique aqui para encomendar este livro!</a>`;
    const linkEncomenda = document.getElementById("linkEncomendaBusca");
    if (linkEncomenda) {
      linkEncomenda.addEventListener("click", () => {
        campoLivro.value = campoBusca.value.trim();
      });
    }
  }
}

btnBuscar.addEventListener("click", buscarLivros);
campoBusca.addEventListener("input", buscarLivros);

// Botão "Reservar" leva o nome do livro direto para o formulário
document.querySelectorAll(".btn-reservar-card").forEach((botao) => {
  botao.addEventListener("click", () => {
    campoLivro.value = botao.dataset.livro;
    document.getElementById("reserva").scrollIntoView({ behavior: "smooth" });
  });
});

// Envio do formulário de reserva/encomenda
const formReserva = document.getElementById("formReserva");
const mensagemForm = document.getElementById("mensagemForm");

formReserva.addEventListener("submit", (e) => {
  e.preventDefault();
  const nome = document.getElementById("nome").value.trim();
  const livro = campoLivro.value.trim();
  mensagemForm.textContent = `Pedido registrado para ${nome}: "${livro}".`;
  formReserva.reset();
});