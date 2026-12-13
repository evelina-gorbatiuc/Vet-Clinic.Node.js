const router = require('express').Router();

router.get('/', (req, res) => res.render('index', { title: 'Главная' }));
const stats = require('../controllers/statsController');
const { isAuthenticated } = require('../middleware/auth');

router.get('/statistics', isAuthenticated, stats.show);
module.exports = router;