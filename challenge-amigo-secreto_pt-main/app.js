// lógica do Amigo Secreto

// Armazena os nomes adicionados
const amigos = [];
let resultadoGlobal = null; // guarda o sorteio completo
let sorteioFeito = false;   // controla se já foi feito o sorteio

// ---------- Utilidades de UI ----------
function atualizarLista() {
  const ul = document.getElementById("listaAmigos");
  ul.innerHTML = "";

  amigos.forEach((nome, i) => {
    const li = document.createElement("li");
    li.textContent = nome;

    // Botão de remover
    const btn = document.createElement("button");
    btn.setAttribute("aria-label", `Remover ${nome} da lista`);
    btn.textContent = "×";
    btn.className = "remove-btn"; 
    btn.onclick = () => removerAmigo(i);

    li.appendChild(btn);
    ul.appendChild(li);
  });
}

function limparResultado() {
  const ul = document.getElementById("resultado");
  ul.innerHTML = "";
}

// ---------- Ações ----------
function adicionarAmigo() {
  const input = document.getElementById("amigo");
  const nome = input.value.trim();

  if (!nome) {
    alert("Digite um nome válido.");
    return;
  }

  // Impede nomes duplicados
  const jaExiste = amigos.some(n => n.toLowerCase() === nome.toLowerCase());
  if (jaExiste) {
    alert("Esse nome já foi adicionado.");
    return;
  }

  amigos.push(nome);
  atualizarLista();
  limparResultado();
  input.value = "";
  input.focus();
}

function removerAmigo(index) {
  amigos.splice(index, 1);
  atualizarLista();
  limparResultado();
}

// Gera um embaralhamento onde ninguém tira a si mesmo (derangement)
function gerarSorteioSemRepetir(arr) {
  if (arr.length < 2) return null;

  let sorteados;
  let valido = false;

  while (!valido) {
    sorteados = [...arr].sort(() => Math.random() - 0.5);
    valido = sorteados.every((nome, i) => nome !== arr[i]);
  }

  return sorteados;
}

function sortearAmigo() {
  const input = document.getElementById("amigo");
  const nome = input.value.trim();

  // Se ainda não fez o sorteio → faz agora
  if (!sorteioFeito) {
    if (amigos.length < 2) {
      alert("Adicione pelo menos 2 nomes para sortear.");
      return;
    }

    resultadoGlobal = gerarSorteioSemRepetir(amigos);

    if (!resultadoGlobal) {
      alert("Não foi possível realizar o sorteio. Tente novamente.");
      return;
    }

    sorteioFeito = true;
    alert("Sorteio feito! Agora digite seu nome e clique novamente em 'Sortear amigo' para descobrir quem você tirou.");
    return;
  }

  // Se já foi feito → revelar só o amigo de quem digitou o nome
  if (!nome) {
    alert("Digite seu nome para ver quem você tirou.");
    return;
  }

  const index = amigos.findIndex(n => n.toLowerCase() === nome.toLowerCase());
  if (index === -1) {
    alert("Esse nome não está na lista.");
    return;
  }

  const ul = document.getElementById("resultado");
  ul.innerHTML = "";

  const li = document.createElement("li");
  li.textContent = `${nome}, você tirou → ${resultadoGlobal[index]}`;
  ul.appendChild(li);
}

// ---------- Qualidade de vida ----------
// Enter para adicionar
(function bindEnter() {
  const input = document.getElementById("amigo");
  if (!input) return;
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") adicionarAmigo();
  });
})();