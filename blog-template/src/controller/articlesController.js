const { unlink } = require("node:fs/promises");
const articlesServices = require('../services/articlesServices');

async function createpost(req, res, next) {
    try {
        const images = (req.files ?? []).map((file) => {
            return `/storage/library/${file.filename}`;
        });

        const createPost = await articlesServices.createPost({
            ...req.body,
            image: images[0] ?? null,
        });

        if (!createPost) {
            throw new Error("Erro ao criar post");
        }

        res.status(201).json({
            status: 201,
            message: 'Created successfuly'
        })
    } catch (error) {
        await Promise.all((req.files ?? []).map(async (file) => {
            try {
                await unlink(file.path);
            } catch (cleanupError) {
                if (cleanupError.code !== "ENOENT") console.error(cleanupError);
            }
        }));
        next(error);
    }
}

async function getPostController(req, res) {

    try {
        const getID = await articlesServices.getPostID(req.params.id);

        if (!getID) {
            return res.status(400).json({
                status: 400,
                message: getID
            })
        }

        res.status(200).json({
            status: 200,
            message: getID
        })

    } catch (error) {
        res.status(500).json({
            status: 500,
            message: error.message
        })
    }
}

async function getAllPostController(req, res, next) {
    try {
        const result = await articlesServices.getAllArticles({
            page: req.query.page,
            limit: req.query.limit
        });

        return res.status(200).json({
            status: 200,
            message: result.posts,
            pagination: result.pagination
        });
    } catch (error) {
        next(error);
    }
}

async function getCategoryPostsController(req, res, next) {
    try {
        const posts = await articlesServices.getCategoryPosts(req.params.slug);

        return res.status(200).json({
            status: 200,
            message: posts
        });
    } catch (error) {
        next(error);
    }
}

module.exports = {
    createpost,
    getPostController,
    getAllPostController,
    getCategoryPostsController
}