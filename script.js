let cardContainer = document.querySelector(".card-container");
const searchInput = document.querySelector("input[type='text']");
let dados = [];

async function carregarDados() {
    try {
        const resposta = await fetch("data.json");
        dados = await resposta.json();
        renderizarCards(dados);
    } catch (error) {
        console.error("Erro ao carregar dados:", error);
    }
}

function iniciarBusca() {
    const termoBusca = searchInput.value.toLowerCase();
    const resultados = dados.filter(dado => dado.nome.toLowerCase().includes(termoBusca));
    renderizarCards(resultados);
}

function renderizarCards(cards) {
    cardContainer.innerHTML = "";
    for (let dado of cards){
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
        <h2>${dado.nome}</h2>
        <p>${dado.data_criacao}</p>
        <p>${dado.descricao}</p>
        <a href="${dado.link}" target="_blank">Saiba mais</a>
        `
        cardContainer.appendChild(article);
    }
}

carregarDados();
