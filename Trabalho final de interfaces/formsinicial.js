const form   = document.getElementById("login-form");
const painel = form;
const erro   = document.getElementById("erro");
const btnAcessibilidade = document.getElementById("btn-acessibilidade");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const usuario = document.getElementById("usuario").value.trim();
  const senha   = document.getElementById("senha").value.trim();

  if (!usuario || !senha) {
    erro.textContent = "Preencha usuário e senha para entrar.";
    painel.classList.remove("tremer");
    void painel.offsetWidth;
    painel.classList.add("tremer");
    return;
  }

  erro.textContent = "";

  try { sessionStorage.setItem("jogador", usuario); } catch (_) {}

  iniciarJogo(usuario);
});

if (btnAcessibilidade) {
  btnAcessibilidade.addEventListener("click", () => {
    window.location.href = "acessibilidade/acessibilidade.html";
  });
}

function iniciarJogo(nome) {
  window.location.href = "jogo/jogo.html";
}
