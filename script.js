let carrinho = [];
let total = 0;

function adicionarAoCarrinho(nome, preco) {
    carrinho.push({ nome: nome, preco: preco });
    total += preco;
    atualizarCarrinho();
}
function atualizarCarrinho() {
    const lista = document.getElementById("lista-carrinho");
    const totalSpan = document.getElementById("total");

    lista.innerHTML = "";

    carrinho.forEach(function (item) {
        const li = document.createElement("li");
        li.textContent = `${item.nome} - R$ ${item.preco}`;
        lista.appendChild(li);
    });

    totalSpan.textContent = total;
}
function limparCarrinho() {
    carrinho = [];
    total = 0;
    atualizarCarrinho();
}
