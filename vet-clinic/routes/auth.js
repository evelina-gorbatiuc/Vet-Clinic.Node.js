const router = require('express').Router();
const c = require('../controllers/authController');
const { isAuthenticated } = require('../middleware/auth');

router.get('/register', c.registerForm);
router.post('/register', c.registerRules, c.register);
router.get('/login', c.loginForm);
router.post('/login', c.login);
router.post('/logout', c.logout);
router.get('/profile', isAuthenticated, c.profile);

module.exports = router;