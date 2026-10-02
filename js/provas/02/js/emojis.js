var btnAmor = document.getElementById("btnAmor");
var btnAlegre = document.getElementById("btnAlegre");
var btnCoco = document.getElementById("btnCoco");
var campoContador = document.getElementById("contador");
var imagemEmoji = document.getElementById("imagemEmoji");

var totalCliques = 0;

function trocarEmoji(caminhoImagem, descricao) {
    imagemEmoji.src = caminhoImagem;
    imagemEmoji.alt = descricao;
    imagemEmoji.style.display = "block";
}

function contarClique() {
    totalCliques = totalCliques + 1;
    campoContador.value = totalCliques;
}

btnAmor.addEventListener("click", function () {
    trocarEmoji("./imagens/amor.jpg", "Emoji de amor");
});

btnAlegre.addEventListener("click", function () {
    trocarEmoji("./imagens/alegre.jpg", "Emoji alegre");
});

btnCoco.addEventListener("click", function () {
    trocarEmoji("./imagens/coco.jpg", "Emoji de cocô");
});

imagemEmoji.addEventListener("click", contarClique);
