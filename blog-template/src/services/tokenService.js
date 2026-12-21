const jwt = require('jsonwebtoken');

const jwtSecret = process.env.JWT_SECRET;

if (!jwtSecret) {
    throw new Error('JWT_SECRET não foi configurado');
}

function generateAccessToken(userId) {
    return jwt.sign(
        {},
        jwtSecret,
        {
            algorithm: 'HS256',
            subject: String(userId),
            expiresIn: '1h',
            issuer: 'blog-api',
            audience: 'blog-api'
        }
    );
}

module.exports = { generateAccessToken };