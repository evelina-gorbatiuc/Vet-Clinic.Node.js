const router = require('express').Router();
const c = require('../controllers/ownerController');
const { isAuthenticated, isAdmin } = require('../middleware/auth');
const { ownerRules, checkId } = require('../middleware/validators');
const admin = [isAuthenticated, isAdmin];

router.get('/', c.list);
router.get('/new', admin, c.createForm);
router.post('/', admin, ownerRules, c.create);
router.get('/:id', checkId, c.show);
router.get('/:id/edit', admin, checkId, c.editForm);
router.post('/:id/edit', admin, checkId, ownerRules, c.update);
router.post('/:id/delete', admin, checkId, c.remove);

module.exports = router;