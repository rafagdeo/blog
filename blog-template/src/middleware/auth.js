const jwt = require('jsonwebtoken');

const jwtSecret = process.env.JWT_SECRET;

if (!jwtSecret) {
    throw new Error('JWT_SECRET não foi configurado');
}

function auth(req, res, next) {
    const authorization = req.get('Authorization');

    if (!authorization) {
        return res.status(401).json({
            status: 401,
            message: 'Autenticação necessária'
        });
    }

    const parts = authorization.trim().split(/\s+/);

    if (
        parts.length !== 2 ||
        parts[0].toLowerCase() !== 'bearer'
    ) {
        return res.status(401).json({
            status: 401,
            message: 'Autenticação inválida'
        });
    }

    let payload;

    try {
        payload = jwt.verify(parts[1], jwtSecret, {
            algorithms: ['HS256'],
            issuer: 'blog-api',
            audience: 'blog-api'
        });
    } catch {
        return res.status(401).json({
            status: 401,
            message: 'Token inválido ou expirado'
        });
    }

    if (typeof payload.sub !== 'string' || payload.sub === '') {
        return res.status(401).json({
            status: 401,
            message: 'Token inválido'
        });
    }

    req.auth = {
        userId: payload.sub
    };

    next();
}

module.exports = auth;