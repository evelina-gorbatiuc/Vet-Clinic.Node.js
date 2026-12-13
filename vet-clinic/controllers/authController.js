const bcrypt = require('bcrypt');
const { body, validationResult } = require('express-validator');
const { User } = require('../models');

exports.registerRules = [
  body('name').trim().notEmpty().withMessage('Введите имя'),
  body('email').trim().toLowerCase().isEmail().withMessage('Неверный email'),
  body('password').isLength({ min: 6 }).withMessage('Пароль минимум 6 символов'),
  body('confirm').custom((value, { req }) => value === req.body.password).withMessage('Пароли не совпадают')
];

exports.registerForm = (req, res) =>
  res.render('auth/register', { title: 'Регистрация', errors: [], data: {} });

exports.register = async (req, res) => {
  const { name, email, password } = req.body;
  const fail = (status, errors) =>
    res.status(status).render('auth/register', { title: 'Регистрация', errors, data: { name, email } });

  const result = validationResult(req);
  if (!result.isEmpty()) return fail(400, result.array().map(e => e.msg));
  if (await User.findOne({ where: { email } })) return fail(409, ['Этот email уже занят']);

  await User.create({ name, email, password: await bcrypt.hash(password, 10) });
  res.redirect('/login');
};

exports.loginForm = (req, res) =>
  res.render('auth/login', { title: 'Вход', errors: [], data: {} });

exports.login = async (req, res, next) => {
  const email = String(req.body.email || '').trim().toLowerCase();
  const user = await User.findOne({ where: { email } });
  const ok = user && await bcrypt.compare(String(req.body.password || ''), user.password);
  if (!ok) {
    return res.status(401).render('auth/login', { title: 'Вход', errors: ['Неверный email или пароль'], data: { email } });
  }

  await user.update({ lastLogin: new Date() });
  req.session.regenerate(err => {
    if (err) return next(err);
    req.session.user = { id: user.id, name: user.name, role: user.role };
    res.redirect('/profile');
  });
};

exports.logout = (req, res, next) => {
  req.session.destroy(err => {
    if (err) return next(err);
    res.redirect('/');
  });
};

exports.profile = async (req, res) => {
  const user = await User.findByPk(req.session.user.id);
  res.render('auth/profile', { title: 'Профиль', user });
};