const express = require('express');
const { login } = require('../controllers/authController');
const { loginValidation, validateRequest } = require('../middleware/validation');

const router = express.Router();

router.post('/login', loginValidation, validateRequest, login);

module.exports = router;
