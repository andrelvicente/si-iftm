var usuarioLogado = localStorage.getItem("usuarioLogado");
var dadosJogadores = localStorage.getItem("jogadores");

if (usuarioLogado == null) {
    window.location.href = "index.html";
} else if (dadosJogadores == null) {
    window.location.href = "jogadores.html";
}

var jogadores = JSON.parse(dadosJogadores);

var spanUsuario = document.getElementById("usuarioLogado");
var spanJogador1 = document.getElementById("nomeJogador1");
var spanJogador2 = document.getElementById("nomeJogador2");
var spanPontos1 = document.getElementById("pontos1");
var spanPontos2 = document.getElementById("pontos2");
var spanVez = document.getElementById("nomeVez");
var spanTempo = document.getElementById("tempo");
var paragrafoStatus = document.getElementById("status");
var selectDificuldade = document.getElementById("dificuldade");
var divTabuleiro = document.getElementById("tabuleiro");
var casas = document.querySelectorAll(".casa");
var btnPlay = document.getElementById("btnPlay");
var btnPause = document.getElementById("btnPause");
var btnStop = document.getElementById("btnStop");
var btnSair = document.getElementById("btnSair");

// Segundos que cada jogador tem para fazer a sua jogada
var tempoPorNivel = { facil: 15, medio: 10, dificil: 5 };

// Todas as combinações de posições que vencem o jogo
var combinacoes = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
];

var tabuleiro = ["", "", "", "", "", "", "", "", ""];
var jogadorAtual = "X";
var jogoAtivo = false;
var pausado = false;
var tempoRestante = 0;
var intervalo = null;
var pontos1 = 0;
var pontos2 = 0;

spanUsuario.textContent = usuarioLogado;
spanJogador1.textContent = jogadores.jogador1;
spanJogador2.textContent = jogadores.jogador2;
spanVez.textContent = jogadores.jogador1;

function nomeDoJogador(simbolo) {
    if (simbolo == "X") {
        return jogadores.jogador1;
    }
    return jogadores.jogador2;
}

function limparTabuleiro() {
    for (var i = 0; i < casas.length; i++) {
        tabuleiro[i] = "";
        casas[i].textContent = "";
        casas[i].classList.remove("x", "o", "vencedora");
    }
}

function bloquearTabuleiro(bloquear) {
    if (bloquear) {
        divTabuleiro.classList.add("bloqueado");
    } else {
        divTabuleiro.classList.remove("bloqueado");
    }
}

// ---------- Timer ----------

function reiniciarTempo() {
    tempoRestante = tempoPorNivel[selectDificuldade.value];
    spanTempo.textContent = tempoRestante;
    spanTempo.classList.remove("acabando");
}

function contarTempo() {
    tempoRestante--;
    spanTempo.textContent = tempoRestante;

    if (tempoRestante <= 3) {
        spanTempo.classList.add("acabando");
    }

    if (tempoRestante == 0) {
        var perdeuVez = nomeDoJogador(jogadorAtual);
        trocarJogador();
        paragrafoStatus.textContent = "Tempo esgotado! " + perdeuVez + " perdeu a vez.";
    }
}

function iniciarTimer() {
    pararTimer();
    intervalo = setInterval(contarTempo, 1000);
}

function pararTimer() {
    if (intervalo != null) {
        clearInterval(intervalo);
        intervalo = null;
    }
}

// ---------- Jogadas ----------

function trocarJogador() {
    if (jogadorAtual == "X") {
        jogadorAtual = "O";
    } else {
        jogadorAtual = "X";
    }
    spanVez.textContent = nomeDoJogador(jogadorAtual);
    reiniciarTempo();
}

function verificarVencedor() {
    for (var i = 0; i < combinacoes.length; i++) {
        var a = combinacoes[i][0];
        var b = combinacoes[i][1];
        var c = combinacoes[i][2];

        if (tabuleiro[a] != "" && tabuleiro[a] == tabuleiro[b] && tabuleiro[a] == tabuleiro[c]) {
            return combinacoes[i];
        }
    }
    return null;
}

function tabuleiroCheio() {
    for (var i = 0; i < tabuleiro.length; i++) {
        if (tabuleiro[i] == "") {
            return false;
        }
    }
    return true;
}

function finalizarPartida(mensagem) {
    jogoAtivo = false;
    pararTimer();
    bloquearTabuleiro(true);
    selectDificuldade.disabled = false;
    paragrafoStatus.textContent = mensagem + " Clique em Play para jogar novamente.";
    mostrarAlerta(mensagem);
}

function marcarVitoria(linha) {
    for (var i = 0; i < linha.length; i++) {
        casas[linha[i]].classList.add("vencedora");
    }

    if (jogadorAtual == "X") {
        pontos1++;
        spanPontos1.textContent = pontos1;
    } else {
        pontos2++;
        spanPontos2.textContent = pontos2;
    }

    finalizarPartida(nomeDoJogador(jogadorAtual) + " venceu!");
}

function jogar(evento) {
    if (!jogoAtivo || pausado) {
        return;
    }

    var casa = evento.target;
    var posicao = Number(casa.dataset.posicao);

    if (tabuleiro[posicao] != "") {
        return;
    }

    tabuleiro[posicao] = jogadorAtual;
    casa.textContent = jogadorAtual;
    casa.classList.add(jogadorAtual.toLowerCase());

    var linhaVencedora = verificarVencedor();

    if (linhaVencedora != null) {
        marcarVitoria(linhaVencedora);
    } else if (tabuleiroCheio()) {
        finalizarPartida("Deu velha! Empate.");
    } else {
        trocarJogador();
        paragrafoStatus.textContent = "Partida em andamento.";
    }
}

// ---------- Botões ----------

function play() {
    limparTabuleiro();
    jogadorAtual = "X";
    spanVez.textContent = nomeDoJogador(jogadorAtual);
    jogoAtivo = true;
    pausado = false;
    btnPause.textContent = "Pause";
    selectDificuldade.disabled = true;
    bloquearTabuleiro(false);
    reiniciarTempo();
    iniciarTimer();
    paragrafoStatus.textContent = "Partida em andamento.";
}

function pause() {
    if (!jogoAtivo) {
        return;
    }

    if (pausado) {
        pausado = false;
        btnPause.textContent = "Pause";
        bloquearTabuleiro(false);
        iniciarTimer();
        paragrafoStatus.textContent = "Partida em andamento.";
    } else {
        pausado = true;
        btnPause.textContent = "Continuar";
        bloquearTabuleiro(true);
        pararTimer();
        paragrafoStatus.textContent = "Jogo pausado.";
    }
}

function stop() {
    jogoAtivo = false;
    pausado = false;
    pararTimer();
    limparTabuleiro();
    bloquearTabuleiro(true);
    jogadorAtual = "X";
    spanVez.textContent = nomeDoJogador(jogadorAtual);
    btnPause.textContent = "Pause";
    selectDificuldade.disabled = false;
    spanTempo.textContent = "--";
    spanTempo.classList.remove("acabando");
    paragrafoStatus.textContent = "Jogo parado. Clique em Play para começar!";
}

function sair() {
    pararTimer();
    localStorage.removeItem("usuarioLogado");
    localStorage.removeItem("jogadores");
    window.location.href = "index.html";
}

for (var i = 0; i < casas.length; i++) {
    casas[i].addEventListener("click", jogar);
}

btnPlay.addEventListener("click", play);
btnPause.addEventListener("click", pause);
btnStop.addEventListener("click", stop);
btnSair.addEventListener("click", sair);
