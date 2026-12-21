const express = require('express');
const validateLogin = require('../middleware/validateLogin');
const auth = require('../middleware/auth');


const router = express.Router();
const userController = require('../controller/userController')

router.get('/api/user/:email', auth, userController.getUser);
router.post('/api/create-user', userController.createUser);
router.post('/api/login', validateLogin, userController.loginUser);
router.delete('/api/delete-user', auth, userController.deleteUser)


router.get('/api/me', auth, (req, res) => {
    return res.status(200).json({
        message: 'Token verificado com sucesso',
        userId: req.auth.userId
    });
});
module.exports = router;