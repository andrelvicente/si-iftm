var campoTexto1 = document.getElementById("texto1");
var campoTexto2 = document.getElementById("texto2");
var btnProcessar = document.getElementById("btnProcessar");
var btnEmojis = document.getElementById("btnEmojis");

alert("Seja bem-vindo!");

function processarTexto() {
    var texto1 = campoTexto1.value.trim();
    var texto2 = campoTexto2.value.trim();

    if (texto1 == "" || texto2 == "") {
        alert("Todos os campos devem ser preenchidos!");
        return;
    }

    localStorage.setItem("texto1", texto1);
    localStorage.setItem("texto2", texto2);

    window.location.href = "./dashboard.html";
}

function verEmojis() {
    window.location.href = "./emojis.html";
}

btnProcessar.addEventListener("click", processarTexto);
btnEmojis.addEventListener("click", verEmojis);
