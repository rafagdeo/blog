const db = require('../database/db');

async function createPost(data) {
    const {
        title,
        shortDescription,
        description,
        image,
        status,
        category,
        user,
    } = data;

    const createSlug = title.trim().replace(/\s+/g, "-").toLowerCase();

    const [result] = await db.execute(
        `INSERT INTO articles (
      title,
      short_description,
      description,
      slug,
      primary_image,
      status,
      category_id,
      user_id
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
            title,
            shortDescription,
            description,
            createSlug,
            image,
            status,
            category,
            user,
        ]
    );

    return result.insertId;
}

async function getAllPost(limit, offset) {
    const [posts] = await db.execute(
        `SELECT
            articles.*,
            categories.name AS category_name
         FROM articles
         LEFT JOIN categories
             ON articles.category_id = categories.id
         ORDER BY articles.id DESC
         LIMIT ? OFFSET ?`,
        [limit, offset]
    );

    const [count] = await db.execute(
        `SELECT COUNT(*) AS total FROM articles`
    );

    return {
        posts,
        total: Number(count[0].total)
    };
}

async function getPost(id) {
    const [result] = await db.execute(
        `SELECT
    articles.id,
    articles.title,
    articles.short_description,
    articles.description,
    articles.slug,
    articles.primary_image,
    articles.status,
    articles.created_at,
    users.name AS user_name,
    categories.name AS category_name
         FROM articles
         LEFT JOIN users
            ON articles.user_id = users.id
         LEFT JOIN categories
            ON articles.category_id = categories.id
         WHERE articles.id = ?`,
        [id]
    );

    return result[0];
}

async function getCategoryPosts(slug) {
    const [result] = await db.execute(
        `SELECT articles.*
         FROM articles
         INNER JOIN categories
             ON articles.category_id = categories.id
         WHERE categories.slug = ?`,
        [slug]
    );

    return result;
}

module.exports = {
    getPost,
    createPost,
    getAllPost,
    getCategoryPosts
}