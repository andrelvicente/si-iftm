// Alerta personalizado, usado no lugar do alert() do navegador.
// aoFechar é opcional: uma função executada quando o usuário clica em "Fechar".
function mostrarAlerta(texto, aoFechar) {
    var fundo = document.createElement("div");
    fundo.className = "alerta-fundo";

    var caixa = document.createElement("div");
    caixa.className = "alerta-caixa";

    var mensagem = document.createElement("p");
    mensagem.textContent = texto;

    var botao = document.createElement("button");
    botao.className = "botao";
    botao.textContent = "Fechar";

    botao.addEventListener("click", function () {
        document.body.removeChild(fundo);
        if (aoFechar) {
            aoFechar();
        }
    });

    caixa.appendChild(mensagem);
    caixa.appendChild(botao);
    fundo.appendChild(caixa);
    document.body.appendChild(fundo);
    botao.focus();
}

function carregarUsuarios() {
    var dados = localStorage.getItem("usuarios");
    if (dados == null) {
        return [];
    }
    return JSON.parse(dados);
}
