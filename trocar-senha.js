
let codigoGerado = "";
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
    

async function irParaEtapa(numero) {
    if (numero === 2) {
        const email = document.getElementById('email').value;
        
        if (email === "") {
            mostrarAlerta("O campo de e-mail é obrigatório");
            return;
        }

        
        try {
            const resposta = await fetch('http://127.0.0.1:3000/verificar-email', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: email })
            });

            const dados = await resposta.json();

            if (!resposta.ok) {
                // Se o servidor responder 404 ou 500
                mostrarAlerta(dados.mensagem || "E-mail não cadastrado.", "Erro");
                return; 
            }
        } catch (error) {
            // Se o servidor estiver desligado ou o CORS bloqueado
            console.error("Erro de conexão:", error);
            mostrarAlerta("Não foi possível conectar ao servidor. Verifique se o backend está rodando.", "Erro de Conexão");
            return;
        }
        // ---------------------------------------------------

        // gera o código
        codigoGerado = Math.floor(100000 + Math.random() * 900000).toString();
        mostrarAlerta("Código enviado: " + codigoGerado, "E-mail Simulado");
    }

    // Troca a tela se o e-mail for válido ou se for para outra etapa
    const etapas = document.querySelectorAll('.passo');
    etapas.forEach(etapa => etapa.classList.remove('ativo'));
    document.getElementById('etapa' + numero).classList.add('ativo');
}

function validarCodigo() {
    const codigoDigitado = document.getElementById('codigo').value;

    if (codigoDigitado == codigoGerado) {
        irParaEtapa(3);
    } else {
        mostrarAlerta("Código incorreto! Tente novamente. (Dica: " + codigoGerado + ")");
    }
}

async function finalizar() {
    const email = document.getElementById('email').value; 
    const senha = document.getElementById('nova_senha').value;
    const confirmaSenha = document.getElementById('confirma_senha').value;

    
    if (senha.length < 8) {
        mostrarAlerta("A senha deve ter no mínimo 8 caracteres.", "Erro");
        return;
    }

    if (senha !== confirmaSenha) {
        mostrarAlerta("As senhas não coincidem.", "Erro");
        return;
    }

    
    try {
        const resposta = await fetch('http://127.0.0.1:3000/alterar-senha', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json' 
            },
            body: JSON.stringify({
                email: email,
                novaSenha: senha
            })
        });

        const dados = await resposta.json();

        if (resposta.ok) {
            mostrarAlerta(dados.mensagem, "Senha alterada!");
            
            setTimeout(() => { window.location.href = "login.html"; }, 2000);
        } else {
            mostrarAlerta(dados.erro, "Erro no Servidor");
        }

    } catch (error) {
        console.error("Erro na requisição:", error);
        mostrarAlerta("Não foi possível conectar ao servidor.", "Erro de Conexão");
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