var usuarioLogado = localStorage.getItem("usuarioLogado");

if (usuarioLogado == null) {
    window.location.href = "index.html";
}

var formJogadores = document.getElementById("formJogadores");
var campoJogador1 = document.getElementById("jogador1");
var campoJogador2 = document.getElementById("jogador2");
var nomeLogado = document.getElementById("nomeLogado");
var linkSair = document.getElementById("linkSair");

nomeLogado.textContent = usuarioLogado;
campoJogador1.value = usuarioLogado;

function salvarJogadores(evento) {
    evento.preventDefault();

    var jogador1 = campoJogador1.value.trim();
    var jogador2 = campoJogador2.value.trim();

    if (jogador1 == "" || jogador2 == "") {
        mostrarAlerta("Informe o nome dos dois jogadores.");
        return;
    }

    if (jogador1.toLowerCase() == jogador2.toLowerCase()) {
        mostrarAlerta("Os jogadores precisam ter nomes diferentes.");
        return;
    }

    var jogadores = { jogador1: jogador1, jogador2: jogador2 };
    localStorage.setItem("jogadores", JSON.stringify(jogadores));
    window.location.href = "jogo.html";
}

function sair(evento) {
    evento.preventDefault();
    localStorage.removeItem("usuarioLogado");
    window.location.href = "index.html";
}

formJogadores.addEventListener("submit", salvarJogadores);
linkSair.addEventListener("click", sair);
