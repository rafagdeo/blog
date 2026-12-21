const express = require('express');
const auth = require('../middleware/auth');
const router = express.Router();
const upload = require("../middleware/upload");

//controllers
const categoryController = require('../controller/categoriesController');
const articleController = require('../controller/articlesController');

//category routes
router.post('/api/create-category', auth, categoryController.createCategory);
router.put('/api/categories/:id', auth, categoryController.updateCategory);
router.get('/api/categories', categoryController.getAllCategories);
router.get('/api/category/:id', categoryController.getCategory);
router.delete('/api/category/', auth, categoryController.deleteCategory);

// articles routes
router.post('/api/create-post', auth, upload.array("images", 1), articleController.createpost);
router.get('/api/articles/:id', articleController.getPostController);
router.get('/api/articles', articleController.getAllPostController);
router.get('/api/categories/:slug/', articleController.getCategoryPostsController);

module.exports = router;