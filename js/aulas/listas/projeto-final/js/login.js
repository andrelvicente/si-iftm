var formLogin = document.getElementById("formLogin");
var campoUsuario = document.getElementById("usuario");
var campoSenha = document.getElementById("senha");

function fazerLogin(evento) {
    evento.preventDefault();

    var usuario = campoUsuario.value.trim();
    var senha = campoSenha.value.trim();

    if (usuario == "" || senha == "") {
        mostrarAlerta("Informe o usuário e a senha.");
        return;
    }

    var usuarios = carregarUsuarios();
    var encontrado = false;

    for (var i = 0; i < usuarios.length; i++) {
        if (usuarios[i].nome == usuario && usuarios[i].senha == senha) {
            encontrado = true;
        }
    }

    if (encontrado) {
        localStorage.setItem("usuarioLogado", usuario);
        window.location.href = "jogadores.html";
    } else {
        mostrarAlerta("Usuário ou senha inválidos. Que pena!");
        campoSenha.value = "";
    }
}

formLogin.addEventListener("submit", fazerLogin);
