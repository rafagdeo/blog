const userService = require('../services/usersServices');
const usersModel = require('../models/usersModel');

async function getUser(req, res) {
    try {
        const userEmail = await userService.getUser(req.params.email);

        if (!userEmail) {
            return res.status(500).json({
                status: 500,
                message: "Já existe um usuário com esse e-mail"
            })
        }

        res.status(200).json({
            status: 200,
            message: userEmail
        })
    } catch (error) {
        console.error(error);

        return res.status(500).json({
            status: 500,
            message: error.message
        });
    }
}
async function createUser(req, res) {

    try {
        const user = await userService.createUser(req.body);

        if (!user) {
            return 'Usuário não válido'
        }

        res.status(201).json({
            status: 201,
            message: 'Usuário criado com sucesso'
        })
    } catch (error) {
        console.error(error);

        return res.status(500).json({
            status: 500,
            message: error.message
        });
    }
}

async function loginUser(req, res) {
    try {
        const userAccess = await userService.loginUser(
            req.body.email,
            req.body.password
        );

        if (!userAccess) {
            return res.status(401).json({
                status: 401,
                message: 'E-mail ou senha inválidos'
            });
        }

        return res.status(200).json({
            status: 200,
            message: 'Login realizado com sucesso',
            accessToken: userAccess.accessToken,
            user: userAccess.user
        });
    } catch (error) {
        res.status(500).json({
            status: 500,
            message: error.message
        });
    }
}

async function deleteUser(req, res) {
    try {
        const userDeleted = await usersModel.deleteUser(req.body.email);

        if (!userDeleted) {
            return res.status(500).json({
                status: 500,
                message: 'Usuário não encontrado'
            })
        }

        return res.status(200).json({
            status: 200,
            message: 'Usuário deletado com sucesso'
        })
    } catch (error) {
        return res.status(500).json({
            status: 500,
            message: error.message
        })
    }
}

module.exports = {
    getUser,
    createUser,
    loginUser,
    deleteUser
}