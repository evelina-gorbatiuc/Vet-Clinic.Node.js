const router = require('express').Router();
const c = require('../controllers/petController');
const { isAuthenticated, isAdmin } = require('../middleware/auth');
const { petRules, checkId } = require('../middleware/validators');
const admin = [isAuthenticated, isAdmin];

router.get('/', c.list);
router.get('/new', admin, c.createForm);
router.post('/', admin, petRules, c.create);
router.get('/:id', checkId, c.show);
router.get('/:id/edit', admin, checkId, c.editForm);
router.post('/:id/edit', admin, checkId, petRules, c.update);
router.post('/:id/delete', admin, checkId, c.remove);

module.exports = router;