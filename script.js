let jogos = [
    {
        id: 1,
        titulo: "God of War Ragnarök",
        genero: "Ação e Aventura 3º Pessoa",
        plataformas: "PC - Console",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/a/a5/God_of_War_Ragnar%C3%B6k_capa.jpg?utm_source=pt.wikipedia.org&utm_campaign=index&utm_content=thumbnail_unscaled&_=20211212165107"

    },
    {
        id: 2,
        titulo: "Spider-Man 2",
        genero: "Ação e Aventura Mundo Aberto",
        plataformas: "PC - Console",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/6/64/Spider-Man_2_2023_capa.jpg?utm_source=pt.wikipedia.org&utm_campaign=index&utm_content=thumbnail_unscaled&_=20231026180647"
    },
    {
        id: 3,
        titulo: "GTA VI",
        genero: "Ação e Aventura Mundo Aberto",
        plataformas: "Console",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/4/46/Grand_Theft_Auto_VI.png?utm_source=pt.wikipedia.org&utm_campaign=parser&utm_content=thumbnail_unscaled"
    },
    {
        id: 4,
        titulo: "Shadow of the Tomb Raider",
        genero: "Ação e Aventura 3º Pessoa",
        plataformas: "PC - Console",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/f/f7/Shadow_of_the_Tomb_Raider_capa.png?utm_source=pt.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
    },
    {
        id: 5,
        titulo: "Lies of P",
        genero: "Soulslike",
        plataformas: "PC - Console",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/d/de/Lies_of_p_cover_art.jpg?utm_source=pt.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
    },
    {
        id: 6,
        titulo: "Pokémon FireRed",
        genero: "RPG",
        plataformas: "Console",
        imagem: "https://geekgamer-capas.nyc3.cdn.digitaloceanspaces.com/8z8yo0f3.jpg"
    },
    {
        id: 7,
        titulo: "Minecraft",
        genero: "Sandbox",
        plataformas: "Multiplataforma",
        imagem: "https://upload.wikimedia.org/wikipedia/pt/9/9c/Minecraft_capa.png?utm_source=pt.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled"
    },
    {
        id: 8,
        titulo: "Red Dead Redemption 2",
        genero: "Ação e Aventura Mundo Aberto",
        plataformas: "PC - Console",
        imagem: "https://thumb.wikimedia.org/wikipedia/pt/thumb/e/e7/Red_Dead_Redemption_2.png/330px-Red_Dead_Redemption_2.png?utm_source=pt.wikipedia.org&utm_campaign=parser&utm_content=thumbnail"
    },
    {
        id: 9,
        titulo: "Hollow Knight",
        genero: "Metroidvania de Ação e Aventura",
        plataformas: "PC - Console",
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnDkwocurIgKxBKwmDqQiNhO6s0BTeyJk9WncUD4pGmlExCkFfbXNeRKI&s=10"
    },
    {
        id: 10,
        titulo: "Resident Evil 4",
        genero: "Survival Horror",
        plataformas: "PC - Console",
        imagem: "https://geekgamer-capas.nyc3.cdn.digitaloceanspaces.com/ntqqk9u0.jpg"
    }
];

const listaJogos = document.getElementById("lista-jogos");

function renderizarJogos(lista) {
    listaJogos.innerHTML = "";

    lista.forEach((jogo) => {
        const li = document.createElement("li");

        li.innerHTML = `
            <article>
                <img src="${jogo.imagem}" alt="Capa do jogo ${jogo.titulo}">
                <div>
                    <h2>${jogo.titulo}</h2>
                    <span>Gênero: ${jogo.genero}</span>
                    <span>Plataformas: ${jogo.plataformas}</span>
                    <button onclick="removerJogo(${jogo.id})">Remover</button>
                </div>
            </article>
        `;

        listaJogos.appendChild(li);
    });
}

renderizarJogos(jogos);

function removerJogo(id) {
    jogos = jogos.filter((jogo) => jogo.id !== id);

    renderizarJogos(jogos);
}

const campoBusca = document.getElementById("campo-busca");

campoBusca.addEventListener("input", () => {
    const termo = campoBusca.value.toLowerCase();

    const jogosFiltrados = jogos.filter((jogo) => {
        return (
            jogo.titulo.toLowerCase().includes(termo) ||
            jogo.genero.toLocaleLowerCase().includes(termo)
        );
    });

    renderizarJogos(jogosFiltrados);
});

const formJogo = document.getElementById("form-jogo");

formJogo.addEventListener("submit", (event) => {
    event.preventDefault();

    const titulo = document.getElementById("titulo").value;
    const genero = document.getElementById("genero").value;
    const plataformas = document.getElementById("plataformas").value;
    const imagemInput = document.getElementById("imagem").value;

    const novoJogo = {
        id: Date.now(),
        titulo: titulo,
        genero: genero,
        plataformas: plataformas,
        imagem: imagemInput || "https://placehold.co/300x400/181b20/9ca3af?text=Sem+Capa"

    };

    jogos.push(novoJogo);
    renderizarJogos(jogos);
    formJogo.reset();
});