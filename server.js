const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bcrypt = require('bcrypt');

const app = express();

// IMPORTANTE: O CORS e o JSON devem vir antes de QUALQUER rota
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',      
    password: '1234', 
    database: 'uepa_projeto'
});

db.connect((err) => {
    if (err) {
        console.error('Erro ao conectar ao banco:', err);
        return;
    }
    console.log('Banco de Dados conectado com sucesso!');
});

// ROTA 1: Verificar E-mail
app.post('/verificar-email', (req, res) => {
    const { email } = req.body;
    db.query("SELECT * FROM usuarios WHERE email = ?", [email], (err, result) => {
        if (err) return res.status(500).json({ erro: "Erro no banco" });
        if (result.length > 0) {
            return res.json({ existe: true });
        } else {
            return res.status(404).json({ mensagem: "E-mail não encontrado no sistema UEPA" });
        }
    });
});

// ROTA 2: Alterar Senha
app.post('/alterar-senha', async (req, res) => { 

    const { email, novaSenha } = req.body;
    console.log("Recebi um pedido de verificação para o email:", req.body.email);
    try {
        const senhaHash = await bcrypt.hash(novaSenha, 10);
        db.query("UPDATE usuarios SET senha = ? WHERE email = ?", [senhaHash, email], (err, result) => {
            if (err) return res.status(500).json({ erro: "Erro ao atualizar" });
            res.json({ mensagem: "Senha redefinida com sucesso!" });
        });
    } catch (e) {
        res.status(500).json({ erro: "Erro na criptografia" });
    }
});

// ROTAS DE LOGIN E CADASTRO (Mantenha as que você já tem, mas sem repetir o app.listen)
app.post('/login', (req, res) => {
    const { email, senha } = req.body;
    const sql = "SELECT * FROM usuarios WHERE email = ?";

    db.query(sql, [email], async (err, results) => {
        if (err) return res.status(500).json({ erro: "Erro no Banco" });
        
        if (results.length > 0) {
            const usuario = results[0];
            // Compara a senha digitada com o hash do banco
            const senhaValida = await bcrypt.compare(senha, usuario.senha);
            
            if (senhaValida || senha === usuario.senha) { // Aceita hash ou texto puro (para usuários antigos)
                res.json({ mensagem: "Login realizado", usuario: usuario.email });
            } else {
                res.json({ erro: "Senha incorreta." });
            }
        } else {
            res.status(401).json({ erro: "E-mail não cadastrado." });
        }
    });
});
app.post('/cadastrar', async (req, res) => {
    const { email, senha, matricula } = req.body;
    
    db.query("SELECT * FROM usuarios WHERE email = ? OR matricula = ?", [email, matricula], async (err, results) => {
        if (err) return res.status(500).json({ erro: "Erro ao verificar" });
        if (results.length > 0) return res.status(400).json({ erro: "E-mail ou Matrícula já existem!" });

        const senhaHash = await bcrypt.hash(senha, 10);
        db.query("INSERT INTO usuarios (email, senha, matricula) VALUES (?, ?, ?)", [email, senhaHash, matricula], (err) => {
            if (err) return res.status(500).json({ erro: "Erro ao inserir" });
            res.json({ mensagem: "Usuário cadastrado com sucesso!" });
        });
    });
});

// APENAS UM app.listen NO FINAL DO ARQUIVO
app.listen(3000, () => {
    console.log("================================");
    console.log("SERVIDOR RODANDO NA PORTA 3000");
    console.log("================================");
});