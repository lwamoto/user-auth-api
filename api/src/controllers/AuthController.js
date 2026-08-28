const Usuario = require('../models/Usuario'); //Tabela User
const bcrypt = require('bcrypt'); //criptografar a senha
const jwt = require('jsonwebtoken'); //gerar o token

class AuthController {
    static async registrar(req, res) {
        try {
            const { email, senha } = req.body;

            // Verifica se usuário já existe
            const userExists = await Usuario.findOne({ email });
            if (userExists) return res.status(400).json({message:'E-mail já cadastrado.'});

            // Criptografar a senha
            const salt = await bcrypt.genSalt(12);
            const senhaHash = await bcrypt.hash(senha, salt);

            // Criar o usuário
            const user = await Usuario.create({ email, senha: senhaHash});
            res.status(201).json({message: 'Usuário criado com sucesso!'});
        } catch (error) {
            res.status(500).json({message: 'Erro no servidor.', error: error.message});
        }
    }

    static async login(req, res) {
        try {
            const { email, senha } = req.body;

            // Verificar se o Usuário existe
            const user = await Usuario.findOne({ email });
            if (!user) return res.status(404).json({message: 'Usuário não encontrado.'});

            // Verificar se é a senha correta
            const checkPassword = await bcrypt.compare(senha, user.senha);
            if (!checkPassword) return res.status(422).json({message: 'Senha inválida'});

            // Gera o Token JWT
            const secret = process.env.SECRET || 'senha'; // O certo é colocar no .ENV
            const token = jwt.sign({id: user._id}, secret, { expiresIn: '1d' });

            res.status(200).json({message: 'Autenticado com sucesso', token});
        } catch (error) {
            res.status(500).json({message: 'Erro no servidor.', error: error.message});
        }
    }
}

module.exports = AuthController;
