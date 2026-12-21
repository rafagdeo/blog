const usersModel = require('../models/usersModel');
const bcrypt = require('bcrypt');
const { generateAccessToken } = require('./tokenService');

async function getUser(email) {

    const emailValid = email;

    const validaUser = await usersModel.getUser(emailValid);

    return validaUser
}

async function createUser(data) {

    if (typeof data.name !== 'string' || data.name === null || data.name === undefined) {
        throw new Error('O nome precisa ser válido');
    }

    if (typeof data.email !== 'string' || data.email === null || data.email === undefined) {
        throw new Error('O email precisa ser válido');
    }

    if (typeof data.phone !== 'string' || data.phone === null || data.phone === undefined) {
        throw new Error('O número precisa ser válido');
    }

    if (typeof data.pass !== 'string' || data.pass === null || data.pass === undefined) {
        throw new Error('a senha precisa ser válido');
    }

    if (typeof data.confirmPass !== 'string' || data.confirmPass === null || data.confirmPass === undefined) {
        throw new Error('O senha precisa ser váido');
    }

    if (data.pass !== data.confirmPass) {
        throw new Error('As senhas não coincidem')
    }

    const passwordHashed = await bcrypt.hash(data.pass, 12);

    const userInfo = {
        name: data.name,
        email: data.email,
        phone: data.phone,
        password: passwordHashed
    }

    const dataUser = await usersModel.createUser(userInfo);

    return dataUser;
}

async function loginUser(email, password) {
    const user = await usersModel.findActiveUserByEmail(email);

    if (!user) {
        return null;
    }

    const passwordValid = await bcrypt.compare(
        password,
        user.password
    );

    if (!passwordValid) {
        return null;
    }

    const accessToken = generateAccessToken(user.id);

    return {
        accessToken,
        user: {
            id: user.id,
            name: user.name,
            email: user.email
        }
    };
}

module.exports = {
    getUser,
    createUser,
    loginUser
}