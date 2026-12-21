const db = require('../database/db');

async function getUser(email) {
    const [rows] = await db.execute(`
        SELECT id, name, email, phone
        FROM users
        WHERE email = ?
    `, [email]);

    return rows[0];
}

async function createUser(data) {

    const { name, email, phone, password } = data;

    const validUser = await getUser(email);

    if (validUser) {
        throw new Error('Email já cadastrado');
    }

    const [result] = await db.execute(`
    INSERT INTO users (name, email, phone, password)
    VALUES (?, ?, ?, ?)
    `, [name, email, phone, password]);

    return result.insertId;
}

async function findActiveUserByEmail(email) {
    const [rows] = await db.execute(
        `SELECT id, name, email, password
         FROM users
         WHERE email = ?
         AND deleted_at IS NULL`,
        [email]
    );

    return rows[0] ?? null;
}

async function deleteUser(email) {
    const [result] = await db.execute(`
        UPDATE users
        SET deleted_at = CURRENT_TIMESTAMP
        WHERE email = ?
          AND deleted_at IS NULL
    `, [email]);

    return result.affectedRows;
}

module.exports = {
    getUser,
    createUser,
    findActiveUserByEmail,
    deleteUser
}