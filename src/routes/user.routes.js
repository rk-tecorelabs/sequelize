const userController = require('../controllers/user.controller');

const router = require('express').Router();

router.get('/', userController.getAllUsers);
router.post('/create', userController.createUser);
router.post('/update', userController.updateUser);

module.exports = router;