var formCadastro = document.getElementById("formCadastro");
var campoUsuario = document.getElementById("usuario");
var campoSenha = document.getElementById("senha");
var campoConfirmar = document.getElementById("confirmarSenha");

// Apenas letras e números, de 3 a 15 caracteres
var padraoUsuario = /^[a-zA-Z0-9]{3,15}$/;

function usuarioExiste(nome) {
    var usuarios = carregarUsuarios();
    for (var i = 0; i < usuarios.length; i++) {
        if (usuarios[i].nome.toLowerCase() == nome.toLowerCase()) {
            return true;
        }
    }
    return false;
}

function cadastrarUsuario(evento) {
    evento.preventDefault();

    var usuario = campoUsuario.value.trim();
    var senha = campoSenha.value.trim();
    var confirmar = campoConfirmar.value.trim();

    if (usuario == "" || senha == "" || confirmar == "") {
        mostrarAlerta("Preencha todos os campos.");
        return;
    }

    if (!padraoUsuario.test(usuario)) {
        mostrarAlerta("O usuário deve ter de 3 a 15 letras ou números, sem espaços.");
        return;
    }

    if (senha.length < 4) {
        mostrarAlerta("A senha deve ter pelo menos 4 caracteres.");
        return;
    }

    if (senha != confirmar) {
        mostrarAlerta("As senhas não conferem.");
        return;
    }

    if (usuarioExiste(usuario)) {
        mostrarAlerta("Esse usuário já existe. Escolha outro nome.");
        return;
    }

    var usuarios = carregarUsuarios();
    usuarios.push({ nome: usuario, senha: senha });
    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    mostrarAlerta("Usuário " + usuario + " cadastrado com sucesso!", function () {
        window.location.href = "index.html";
    });
}

formCadastro.addEventListener("submit", cadastrarUsuario);
