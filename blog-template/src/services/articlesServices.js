const articlesModel = require('../models/articlesModel');
const categoryModel = require('../models/categoriesModel');
const userService = require('../services/usersServices')
const stringMiddleware = require('../middleware/stringValid');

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

    const validTitle = stringMiddleware(title);
    const validShortDescription = stringMiddleware(shortDescription);
    const validDescription = stringMiddleware(description);
    const validStatus = stringMiddleware(status);

    const getCategory = await categoryModel.searchCategory(
        typeof category === "object" && category !== null ? category : { id: category }
    );
    const getUser = await userService.getUser(user)

    if (getCategory.length === 0) {
        throw new Error('Category is not valid');
    }

    if (!getUser) {
        throw new Error('User not found');
    }

    if (!image) {
        const error = new Error('A imagem principal é obrigatória');
        error.status = 400;
        throw error;
    }

    const formatPost = {
        title: validTitle,
        shortDescription: validShortDescription,
        description: validDescription,
        image,
        status: validStatus,
        category: getCategory[0].id,
        user: getUser.id,
    };

    return articlesModel.createPost(formatPost);

}

async function getPostID(id) {
    const postID = id;

    const getPost = await articlesModel.getPost(postID);

    return getPost;
}

async function getAllArticles({ page = "1", limit = "10" } = {}) {
    const currentPage = Number(page);
    const pageSize = Number(limit);

    if (
        !Number.isSafeInteger(currentPage) ||
        currentPage < 1 ||
        !Number.isSafeInteger(pageSize) ||
        pageSize < 1 ||
        pageSize > 100
    ) {
        const error = new Error(
            "page deve ser um inteiro positivo e limit deve estar entre 1 e 100"
        );

        error.status = 400;
        throw error;
    }

    const offset = (currentPage - 1) * pageSize;

    if (!Number.isSafeInteger(offset)) {
        const error = new Error("Página fora do intervalo permitido");
        error.status = 400;
        throw error;
    }

    const { posts, total } = await articlesModel.getAllPost(
        pageSize,
        offset
    );

    const totalPages = Math.ceil(total / pageSize);

    return {
        posts,
        pagination: {
            page: currentPage,
            limit: pageSize,
            total,
            totalPages,
            hasNextPage: currentPage < totalPages,
            hasPreviousPage: currentPage > 1
        }
    };
}

async function getCategoryPosts(slug) {
    return articlesModel.getCategoryPosts(slug);
}

module.exports = {
    createPost,
    getPostID,
    getAllArticles,
    getCategoryPosts
}