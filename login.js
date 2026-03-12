    const olhoaperto = document.querySelector('#olho_aperto');
    const olhofechado = document.querySelector('#olho_fechado');
    const senhaInput = document.querySelector('#senha');
    function toggleSenha(){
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
    olhoaperto.addEventListener('click', toggleSenha);
    olhofechado.addEventListener('click', toggleSenha);

    async function realizarLogin() {
        const email = document.getElementById('email').value;
        const senha = document.getElementById('senha').value;

        
        if (!email || !senha) {
            mostrarAlerta("Por favor, preencha todos os campos.");
            return;
        }

        try {
            const resposta = await fetch('http://localhost:3000/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, senha })
            });

            const dados = await resposta.json();

            if (resposta.ok) {
                mostrarAlerta("Bem-vindo, " + dados.usuario);
                
                window.location.href = "pagina-principal.html"; 
            } else {
                mostrarAlerta(dados.erro || "E-mail ou senha incorretos.");
            }
        } catch (error) {
            console.error("Erro ao conectar:", error);
            mostrarAlerta("Não foi possível conectar ao servidor. Verifique se o Node.js está rodando.");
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