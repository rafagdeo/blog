function validateLogin(req, res, next) {
    const { email, password } = req.body ?? {};

    if (typeof email !== 'string' || email.trim() === '') {
        return res.status(400).json({
            status: 400,
            message: 'Informe um e-mail válido'
        });
    }

    if (typeof password !== 'string' || password.length === 0) {
        return res.status(400).json({
            status: 400,
            message: 'Informe uma senha válida'
        });
    }

    next();
}

module.exports = validateLogin;