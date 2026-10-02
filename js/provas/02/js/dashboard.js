var btnMostrar = document.getElementById("btnMostrar");
var resultado1 = document.getElementById("resultado1");
var resultado2 = document.getElementById("resultado2");
var resultado3 = document.getElementById("resultado3");
var resultado4 = document.getElementById("resultado4");
var resultado5 = document.getElementById("resultado5");
var resultado6 = document.getElementById("resultado6");
var resultado7 = document.getElementById("resultado7");
var resultado8 = document.getElementById("resultado8");

function mostrarInformacoes() {
    var texto1 = localStorage.getItem("texto1");
    var texto2 = localStorage.getItem("texto2");

    if (texto1 == null || texto2 == null) {
        alert("Todos os campos devem ser preenchidos!");
        return;
    }

    var textoConcatenado = texto1 + " " + texto2;
    var palavras = textoConcatenado.split(" ");
    var palavrasTexto1 = texto1.split(" ");
    var palavrasTexto2 = texto2.split(" ");

    resultado1.textContent = texto1;
    resultado2.textContent = texto2;
    resultado3.textContent = textoConcatenado;
    resultado4.textContent = palavras[0];
    resultado5.textContent = palavras[palavras.length - 1];
    resultado6.textContent = texto1.toLowerCase() + " " + texto2.toUpperCase();
    resultado7.textContent = palavrasTexto1[0] + " " + palavrasTexto2[1].toUpperCase();
    resultado8.textContent = palavras.length;
}

btnMostrar.addEventListener("click", mostrarInformacoes);
