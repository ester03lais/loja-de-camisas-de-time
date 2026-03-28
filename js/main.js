const listaProdutos = document.getElementById("lista-produtos");
const tema = document.getElementById("trocaTema");
const aumenta = document.getElementById("aumenta");
const diminui = document.getElementById("diminui");
const lerPg = document.getElementById("lerPg");
const formPesquisa = document.getElementById("form-pesquisa");
const campoPesquisa = document.getElementById("campo-pesquisa");

let produtos = [];

async function buscarProdutos() {
    const resposta = await fetch("assets/data/produtos.json");
    produtos = await resposta.json();
    mostrarProdutos(produtos);
}

function mostrarProdutos(lista) {
    listaProdutos.innerHTML = "";

    lista.forEach(produto => {
        const card = document.createElement("div");
        card.classList.add("col-md-4", "mb-4");

        card.innerHTML = `
            <div class="card h-100 shadow-sm">
                <img src="${produto.imagem}" class="card-img-top" style="height:300px; object-fit:contain;">
                <div class="card-body d-flex flex-column">
                    <h5>${(produto.nome) + " ..."}</h5>
                    <p>${(produto.descricao || "").substring(0,50) + " ..."}</p>

                    <p class="fs-5 fw-bold text-green">
                        ${produto.preco.toLocaleString('pt-BR', {
                            style: 'currency',
                            currency: 'BRL'
                        })}
                    </p>
                    
                    <div class="mt-auto">
                        <button class="btn btn-primary w-100 mb-2 btn-detalhes">Ver Detalhes</button>
                        <button class="btn btn-success w-100">Comprar</button>
                    </div>
                </div>
            </div>
        `;

        const botaoDetalhes = card.querySelector(".btn-detalhes");
        botaoDetalhes.addEventListener("click", () => {
            window.location.href = `pages/detalhe.html?produto=${produto.slug}`;
        });

        listaProdutos.appendChild(card);
    });
}

function trocaTema() {
    const body = document.body;
    const temaAtual = body.getAttribute("data-bs-theme");

    body.setAttribute("data-bs-theme", temaAtual === "dark" ? "light" : "dark");
}

function aumentarTexto() {
    document.body.style.fontSize = "20px";
}

function diminuirTexto() {
    document.body.style.fontSize = "14px";
}

function lerPagina() {
    const texto = document.body.innerText;
    const fala = new SpeechSynthesisUtterance(texto);
    fala.lang = "pt-BR";
    speechSynthesis.speak(fala);
}
function pesquisarProdutos() {
    const texto = campoPesquisa.value.toLowerCase().trim();
    const produtoFiltrados = produtos.filter(produto =>
        produto.nome.toLowerCase().includes(texto) ||
        produto.descricao.toLowerCase().includes(texto)
    );
    mostrarProdutos(produtoFiltrados);
}
formPesquisa.addEventListener("submit", function(event) {
    event.preventDefault();
    pesquisarProdutos();
});

tema.addEventListener("click", trocaTema);
aumenta.addEventListener("click", aumentarTexto);
diminui.addEventListener("click", diminuirTexto);
lerPg.addEventListener("click", lerPagina);

document.addEventListener("DOMContentLoaded", buscarProdutos);