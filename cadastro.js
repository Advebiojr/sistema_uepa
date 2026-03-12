
function toggleSenha(idInput, idAberto, idFechado){
    const olhoaperto = document.querySelector(idAberto);
    const olhofechado = document.querySelector(idFechado);
    const senhaInput = document.querySelector(idInput);
    
        if (senhaInput.type === 'password'){
            senhaInput.type = 'text';
            olhoaperto.style.display = 'none';
            olhofechado.style.display = 'block';
        } else{
            senhaInput.type = 'password';
            olhoaperto.style.display = 'block';
            olhofechado.style.display = 'none';
        }
}
function validarFormatoEmail(email) {
    // Esta regra verifica o padrão básico de e-mail
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}
async function realizarCadastro() {
    const email = document.getElementById('email').value;
    const matricula = document.getElementById('matricula').value;
    const senha = document.getElementById('senha').value;
    const confirmeSenha = document.getElementById('confirmeSenha').value;

    if (!email || !senha || !matricula) {
        mostrarAlerta("Por favor, preencha todos os campos.");
        return;
    }

    if(!validarFormatoEmail(email)){
        mostrarAlerta("Por favor, insira um e-mail válido (ex: nome@uepa.br).")
        return;
    }

    if(matricula.length < 8){
        mostrarAlerta("Por favor insira uma matricula válida deve conter no mínimo 8 caracteres.")
        return;
    }

    if(senha.length < 8){
        mostrarAlerta("A senha deve ter no mínimo 8 caracteres.")
        return;
    }

    if (senha !== confirmeSenha) {
        mostrarAlerta("As senhas não coincidem!");
        return;
    }

    try {
        // Mudado para 127.0.0.1 para evitar erros de DNS local
        const resposta = await fetch('http://127.0.0.1:3000/cadastrar', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, senha, matricula })
        });

        const dados = await resposta.json();

        if (resposta.ok) {
            mostrarAlerta("Usuário cadastrado com sucesso!", "Sucesso");
            setTimeout(() => {
                window.location.href = "login.html"; 
            }, 2000);
        } else {
            mostrarAlerta(dados.erro || "Erro ao realizar cadastro.");
        }
    } catch (error) {
        console.error("Erro ao conectar:", error);
        mostrarAlerta("Não foi possível conectar ao servidor. Verifique se o backend está rodando.");
    }
}

function mostrarAlerta(mensagem, titulo = "Sistema UEPA") {
    document.getElementById('alert-title').innerText = titulo;
    document.getElementById('alert-message').innerText = mensagem;
    document.getElementById('custom-alert-overlay').style.display = 'flex';
}

function fecharAlerta() {
    document.getElementById('custom-alert-overlay').style.display = 'none';
}
