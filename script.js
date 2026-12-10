const API_KEY = "b8a4ce7d0c9c4947ae35b929857ca824"; 
const BASE_URL = "https://api.rawg.io/api/games";

let jogos = [];

const listaJogos = document.getElementById("lista-jogos");
const campoBusca = document.getElementById("campo-busca");
const formJogo = document.getElementById("form-jogo");

async function carregarJogosAPI(termoBusca = "") {
    listaJogos.innerHTML = `<p class="text-secondary">Carregando jogos...</p>`;

    try {
        const url = termoBusca
            ? `${BASE_URL}?key=${API_KEY}&search=${encodeURIComponent(termoBusca)}&page_size=12`
            : `${BASE_URL}?key=${API_KEY}&page_size=12`;

        const resposta = await fetch(url);
        const dados = await resposta.json();

        jogos = dados.results.map((item) => ({
            id: item.id,
            titulo: item.name,
            genero: item.genres.map((g) => g.name).join(", ") || "Não informado",
            plataformas: item.parent_platforms
                ? item.parent_platforms.map((p) => p.platform.name).join(" - ")
                : "Multiplataforma",
            imagem: item.background_image || "https://placehold.co/300x400/181b20/9ca3af?text=Sem+Capa"
        }));

        renderizarJogos(jogos);
    } catch (erro) {
        console.error("Erro ao buscar jogos:", erro);
        listaJogos.innerHTML = `<p class="text-danger">Erro ao carregar jogos da API. Verifique sua chave.</p>`;
    }
}

function renderizarJogos(lista) {
    listaJogos.innerHTML = "";

    lista.forEach((jogo) => {
        const li = document.createElement("li");
        li.className = "col";

        li.innerHTML = `
            <div class="card h-100 shadow-sm">
                <img src="${jogo.imagem}" class="card-img-top" alt="Capa de ${jogo.titulo}">
                <div class="card-body d-flex flex-column">
                    <h2 class="card-title h6 fw-bold">${jogo.titulo}</h2>
                    <p class="card-text small text-secondary mb-1">Gênero: ${jogo.genero}</p>
                    <p class="card-text small text-secondary mb-3">Plataformas: ${jogo.plataformas}</p>
                    <button onclick="removerJogo(${jogo.id})" class="btn btn-outline-danger btn-sm mt-auto">
                        Remover
                    </button>
                </div>
            </div>
        `;

        listaJogos.appendChild(li);
    });
}

function removerJogo(id) {
    jogos = jogos.filter((jogo) => jogo.id !== id);
    renderizarJogos(jogos);
}

let timerBusca;
campoBusca.addEventListener("input", () => {
    clearTimeout(timerBusca);
    timerBusca = setTimeout(() => {
        const termo = campoBusca.value.trim();
        carregarJogosAPI(termo);
    }, 500);
});

formJogo.addEventListener("submit", (event) => {
    event.preventDefault();

    const novoJogo = {
        id: Date.now(),
        titulo: document.getElementById("titulo").value,
        genero: document.getElementById("genero").value,
        plataformas: document.getElementById("plataformas").value,
        imagem: document.getElementById("imagem").value || "https://placehold.co/300x400/181b20/9ca3af?text=Sem+Capa"
    };

    jogos.unshift(novoJogo); 
    renderizarJogos(jogos);
    formJogo.reset();
});

carregarJogosAPI();
