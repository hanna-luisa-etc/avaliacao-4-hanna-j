// Alterna o menu responsivo em telas menores e atualiza o estado ARIA
const btnMenu = document.getElementById("btnMenu");
const menuPrincipal = document.getElementById("menuPrincipal");

btnMenu.addEventListener("click", () => {
  const aberto = menuPrincipal.classList.toggle("aberto");
  btnMenu.setAttribute("aria-expanded", aberto);
});

// Filtra os livros pelo texto digitado e oferece atalho de encomenda se não houver resultado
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
    resultadoBusca.textContent = `Encontramos ${encontrados} livro(s) com "${campoBusca.value.trim()}".`;
  } else {
    resultadoBusca.innerHTML = `"${campoBusca.value.trim()}" não está no catálogo agora. <a href="#reserva" id="linkEncomendaBusca">Clique aqui para encomendar este livro!</a>`;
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

// Preenche o campo do livro ao clicar em "Reservar" em qualquer card e rola até o formulário
document.querySelectorAll(".btn-reservar-card").forEach((botao) => {
  botao.addEventListener("click", () => {
    campoLivro.value = botao.dataset.livro;
    document.getElementById("reserva").scrollIntoView({ behavior: "smooth" });
  });
});

// Gerencia o envio do formulário, sugestão clicável de e-mail via localStorage e aviso temporizado
const formReserva = document.getElementById("formReserva");
const campoNome = document.getElementById("nome");
const campoEmail = document.getElementById("email");
const campoGenero = document.getElementById("genero");
const listaSugestaoEmail = document.getElementById("listaSugestaoEmail");
const mensagemForm = document.getElementById("mensagemForm");
const chaveEmailRascunho = "orbitaLiterariaEmailRascunho";
let timeoutMensagem;

function esconderSugestoesEmail() {
  listaSugestaoEmail.classList.remove("visivel");
  listaSugestaoEmail.innerHTML = "";
}

function atualizarSugestoesEmail() {
  const emailSalvo = localStorage.getItem(chaveEmailRascunho);
  const digitado = campoEmail.value.trim().toLowerCase();

  if (!emailSalvo) {
    esconderSugestoesEmail();
    return;
  }

  // Só mantém a sugestão visível se o início digitado corresponder ao e-mail salvo
  if (digitado && !emailSalvo.toLowerCase().startsWith(digitado)) {
    esconderSugestoesEmail();
    return;
  }

  if (digitado === emailSalvo.toLowerCase()) {
    esconderSugestoesEmail();
    return;
  }

  listaSugestaoEmail.innerHTML = "";
  const botaoSugestao = document.createElement("button");
  botaoSugestao.type = "button";
  botaoSugestao.className = "item-sugestao-email";
  botaoSugestao.textContent = emailSalvo;

  botaoSugestao.addEventListener("click", () => {
    campoEmail.value = emailSalvo;
    esconderSugestoesEmail();
  });

  listaSugestaoEmail.appendChild(botaoSugestao);
  listaSugestaoEmail.classList.add("visivel");
}

campoEmail.addEventListener("focus", atualizarSugestoesEmail);
campoEmail.addEventListener("input", atualizarSugestoesEmail);

document.addEventListener("click", (e) => {
  if (!e.target.closest(".campo-email-sugestao")) {
    esconderSugestoesEmail();
  }
});

formReserva.addEventListener("submit", (e) => {
  e.preventDefault();

  const nome = campoNome.value.trim();
  const email = campoEmail.value.trim();
  const livro = campoLivro.value.trim();

  localStorage.setItem(chaveEmailRascunho, email);
  esconderSugestoesEmail();

  // Reinicia o temporizador caso um novo envio ocorra antes de 10 segundos
  clearTimeout(timeoutMensagem);

  mensagemForm.className = "mensagem-form mensagem-sucesso";
  mensagemForm.innerHTML = `
    <span class="titulo-sucesso">✨ Sua encomenda foi feita com sucesso!</span><br />
    Obrigado, ${nome}! Registramos a sua solicitação de <span class="livro-sucesso">"${livro}"</span> e enviaremos os próximos detalhes para ${email}. O pagamento é combinado por e-mail após a confirmação da sua encomenda.
  `;

  formReserva.reset();

  timeoutMensagem = setTimeout(() => {
    mensagemForm.className = "mensagem-form";
    mensagemForm.innerHTML = "";
  }, 10000);
});