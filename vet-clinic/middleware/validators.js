const { body, param, validationResult } = require('express-validator');
const { Owner } = require('../models');

const text = (field, message) =>
  body(field).trim().isLength({ min: 2, max: 100 }).withMessage(message);

exports.ownerRules = [
  text('fullName', 'Введите ФИО'),
  text('address', 'Введите адрес'),
  body('phone').isLength({ min: 8, max: 15 }).withMessage('Неверный телефон'),
  body('email').isEmail().withMessage('Неверный email')
];

exports.petRules = [
  text('name', 'Введите кличку'),
  text('species', 'Введите вид'),
  text('breed', 'Введите породу'),
  body('age').isInt({ min: 0, max: 50 }).withMessage('Возраст от 0 до 50'),
  body('weight').isFloat({ min: 0.1, max: 200 }).withMessage('Вес от 0.1 до 200'),
  body('ownerId').isInt().bail().custom(async id => {
    if (!await Owner.findByPk(id)) throw new Error();
  }).withMessage('Выберите хозяина')
];
exports.checkId = [
  param('id').isInt({ min: 1, max: 1000000 }),
  (req, res, next) => {
    if (validationResult(req).isEmpty()) return next();
    res.status(400).render('error', { title: 'Ошибка', message: 'Некорректный ID' });
  }
];