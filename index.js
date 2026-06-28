const formulario = document.querySelector(".contato-form");
const nome = document.querySelector("#nome");
const email = document.querySelector("#email");
const mensagem = document.querySelector("#mensagem");

if (window.location.hash) {
  history.replaceState(null, "", window.location.pathname);
  window.scrollTo(0, 0);
}

const emailValido = (valor) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor);
};

const mostrarErro = (campo, texto) => {
  campo.classList.add("campo-erro");

  const erro = document.createElement("span");
  erro.classList.add("mensagem-erro");
  erro.textContent = texto;

  campo.parentElement.appendChild(erro);
};

const limparErros = () => {
  document
    .querySelectorAll(".campo-erro")
    .forEach((c) => c.classList.remove("campo-erro"));
  document.querySelectorAll(".mensagem-erro").forEach((e) => e.remove());
};

const sucesso = () => {
  formulario.innerHTML = `
    <p class="sucesso">Mensagem enviada! Em breve entro em contato.</p>
  `;
};

formulario.addEventListener("submit", (e) => {
  e.preventDefault();

  limparErros();
  let valido = true;

  if (nome.value.trim() === "") {
    mostrarErro(nome, "Informe seu nome");
    valido = false;
  }

  if (!emailValido(email.value)) {
    mostrarErro(email, "Informe um e-mail válido");
    valido = false;
  }

  if (mensagem.value.trim() === "") {
    mostrarErro(mensagem, "Escreva uma mensagem");
    valido = false;
  }

  if (valido) {
    nome.value = "";
    email.value = "";
    mensagem.value = "";
    sucesso();
  }
});
