const jwt = require('jsonwebtoken');

function verificarToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Formato: "Bearer TOKEN"

    if (!token) return res.status(401).json({ message: 'Acesso negado. Token não fornecido.' });

    try {
        const secret = process.env.SECRET || 'senha';
        const payload = jwt.verify(token, secret);
        req.usuarioId = payload.id; // Guarda o ID para ser usado, se precisar
        next(); // Pode entrar!
    } catch (error) {
        res.status(400).json({ message: 'Token inválido.' });
    }
}

module.exports = verificarToken;
