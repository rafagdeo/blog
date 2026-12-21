const db = require('../database/db');

async function getAllCategories() {
    const [rows] = await db.execute(`SELECT id, name, slug FROM categories`);

    return rows;
}

async function searchCategory({ id, name } = {}) {
    if (id == null && !name) {
        console.log(id, name)
        throw new Error('Informe o ID ou o nome da categoria');
    }

    const conditions = [];
    const values = [];

    if (id != null) {
        conditions.push('id = ?');
        values.push(id);
    }

    if (name) {
        conditions.push('name = ?');
        values.push(name);
    }

    const sql = `
        SELECT id, name, slug
        FROM categories
        WHERE ${conditions.join(' OR ')}
    `;

    const [rows] = await db.execute(sql, values);

    return rows;
}

async function createCategory(categoryName) {
    const name = categoryName.trim();

    if (!name) {
        throw new Error('Informe o nome da categoria');
    }

    const existingCategories = await searchCategory({ name });

    if (existingCategories.length > 0) {
        throw new Error('Categoria já cadastrada');
    }

    const slug = name
        .toLowerCase()
        .replace(/\s+/g, '-');

    const [result] = await db.execute(
        'INSERT INTO categories (name, slug) VALUES (?, ?)',
        [name, slug]
    );

    return result.insertId;
}

async function updateCategory(id, name) {

    const setSlug = name.replace(' ', '-').toLowerCase();

    const [result] = await db.execute(
        'UPDATE categories SET name = ?, slug = ? WHERE id = ?',
        [name, setSlug, id]
    );

    return result.affectedRows;
}

module.exports = {
    getAllCategories,
    searchCategory,
    createCategory,
    updateCategory,

}