function mostrarResultado(id, mensagem, ehErro) {
  const area = document.getElementById(id);
  area.textContent = mensagem;
  area.classList.toggle("erro", ehErro === true);
}

function alterarTitulo() {
  const campo = document.getElementById("novo-titulo");
  const titulo = document.getElementById("titulo");
  const texto = campo.value.trim();

  if (texto === "") {
    mostrarResultado("resultado-titulo", "Digite um título antes de alterar.", true);
    campo.focus();
    return;
  }

  titulo.textContent = texto;
  campo.value = "";
  mostrarResultado("resultado-titulo", "Título alterado com sucesso.");
}

function atualizarAviso() {
  const campo = document.getElementById("nova-mensagem");
  const aviso = document.querySelector("p.aviso");
  const texto = campo.value.trim();

  if (texto === "") {
    mostrarResultado("resultado-aviso", "Digite uma mensagem antes de atualizar.", true);
    campo.focus();
    return;
  }

  aviso.textContent = texto;
  campo.value = "";
  mostrarResultado("resultado-aviso", "Aviso atualizado.");
}

function destacarParagrafos() {
  const paragrafos = document.querySelectorAll("p.destaque");
  paragrafos.forEach(function (paragrafo) {
    paragrafo.classList.add("realce");
  });
}

function restaurarParagrafos() {
  const paragrafos = document.querySelectorAll("p.destaque");
  paragrafos.forEach(function (paragrafo) {
    paragrafo.classList.remove("realce");
  });
}

function contarItens() {
  const itens = document.getElementsByTagName("li");
  const total = itens.length;
  const palavra = total === 1 ? "item" : "itens";
  mostrarResultado("resultado-itens", `A lista tem ${total} ${palavra}.`);
}

function contarCards() {
  const cards = document.getElementsByClassName("card-curso");
  const total = cards.length;
  const palavra = total === 1 ? "cartão de curso" : "cartões de curso";
  mostrarResultado("resultado-cards", `Foram encontrados ${total} ${palavra}.`);
}

function mostrarTurno() {
  const opcoes = document.getElementsByName("turno");
  let escolhido = "";

  for (let i = 0; i < opcoes.length; i++) {
    if (opcoes[i].checked) {
      escolhido = opcoes[i].value;
      break;
    }
  }

  if (escolhido === "") {
    mostrarResultado("resultado-turno", "Nenhum turno selecionado. Escolha uma opção.", true);
  } else {
    mostrarResultado("resultado-turno", `Turno selecionado: ${escolhido}.`);
  }
}

document.getElementById("btn-titulo").addEventListener("click", alterarTitulo);
document.getElementById("btn-aviso").addEventListener("click", atualizarAviso);
document.getElementById("btn-destacar").addEventListener("click", destacarParagrafos);
document.getElementById("btn-restaurar").addEventListener("click", restaurarParagrafos);
document.getElementById("btn-itens").addEventListener("click", contarItens);
document.getElementById("btn-cards").addEventListener("click", contarCards);
document.getElementById("btn-turno").addEventListener("click", mostrarTurno);
