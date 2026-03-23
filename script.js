// Seleciona os elementos da página
const form = document.getElementById("form-contato");
const inputNome = document.getElementById("inp-nome");
const inputTel = document.getElementById("inp-tel");
const lista = document.getElementById("lista-contatos");
const totalEl = document.getElementById("total");
const emptyEl = document.getElementById("empty");

// Array que guarda todos os contatos
let contatos = [];

// Função que atualiza o contador na sidebar
function atualizarContador() {
  totalEl.textContent = contatos.length;
}

// Função que mostra ou esconde o "empty state"
function atualizarEmpty() {
  if (contatos.length === 0) {
    emptyEl.style.display = "block";
  } else {
    emptyEl.style.display = "none";
  }
}

// Função que remove um contato pelo índice
function removerContato(index) {
  contatos.splice(index, 1); // remove 1 item na posição index
  renderizarLista();          // redesenha a lista
}

// Função que desenha toda a lista na tela
function renderizarLista() {
  // Remove todos os itens (exceto o empty state)
  const itens = lista.querySelectorAll("li.contato");
  itens.forEach(item => item.remove());

  // Cria um <li> para cada contato no array
  contatos.forEach(function(contato, index) {
    const li = document.createElement("li");
    li.classList.add("contato");

    // Coluna do nome
    const spanNome = document.createElement("span");
    spanNome.classList.add("contato-nome");
    spanNome.textContent = contato.nome;

    // Coluna do telefone
    const spanTel = document.createElement("span");
    spanTel.classList.add("contato-tel");
    spanTel.textContent = contato.telefone;

    // Botão de remover
    const btnRemover = document.createElement("button");
    btnRemover.classList.add("btn-remover");
    btnRemover.innerHTML = "&#x2715;"; // símbolo ✕
    btnRemover.title = "Remover contato";

    // Quando clicar no botão, remove o contato
    btnRemover.addEventListener("click", function() {
      removerContato(index);
    });

    // Monta o <li> com os três elementos
    li.appendChild(spanNome);
    li.appendChild(spanTel);
    li.appendChild(btnRemover);

    // Adiciona o <li> na lista
    lista.appendChild(li);
  });

  atualizarContador();
  atualizarEmpty();
}

// Escuta o envio do formulário
form.addEventListener("submit", function(event) {
  event.preventDefault(); // evita recarregar a página

  const nome = inputNome.value.trim();       // .trim() remove espaços extras
  const telefone = inputTel.value.trim();

  // Cria um objeto com os dados do contato
  const novoContato = {
    nome: nome,
    telefone: telefone
  };

  // Adiciona no array
  contatos.push(novoContato);

  // Atualiza a lista na tela
  renderizarLista();

  // Limpa os campos
  form.reset();
  inputNome.focus(); // coloca o cursor de volta no campo nome
});
