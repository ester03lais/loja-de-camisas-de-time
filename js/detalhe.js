const detalheContainer = document.getElementById("detalhe-produto");
const tema = document.getElementById("trocaTema");
const aumenta = document.getElementById("aumenta");
const diminui = document.getElementById("diminui");
const lerPg = document.getElementById("lerPg");

async function carregarDetalhe() {
    const resposta = await fetch("../assets/data/produtos.json");
    const produtos = await resposta.json();

    const params = new URLSearchParams(window.location.search);
    const slug = params.get("produto");

    const produto = produtos.find(p => p.slug === slug);

    if (!produto) {
        detalheContainer.innerHTML = "<p>Produto não encontrado</p>";
        return;
    }

    detalheContainer.innerHTML = `
        <div class="container mt-5">
            <div class="row align-items-center">
                
                <div class="col-md-6 text-center">
                    <img src="../${produto.imagem}" class="img-fluid imagem-produto">
                </div>

                <div class="col-md-6">
                    <h2>${produto.nome}</h2>
                    <p>${produto.descricao}</p>

                    <h4 class="fw-bold">
                        ${produto.preco.toLocaleString('pt-BR', {
                            style: 'currency',
                            currency: 'BRL'
                        })}
                    </h4>

                    <button class="btn btn-success w-100 mt-3">Comprar</button>
                    <button onclick="history.back()" class="btn btn-primary mt-3">Voltar</button>
                </div>

            </div>
        </div>
    `;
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


document.addEventListener("DOMContentLoaded", carregarDetalhe);
tema.addEventListener("click", trocaTema);
aumenta.addEventListener("click", aumentarTexto);
diminui.addEventListener("click", diminuirTexto);
lerPg.addEventListener("click", lerPagina);