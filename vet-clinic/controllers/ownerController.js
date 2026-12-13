const { validationResult } = require('express-validator');
const { Owner, Pet } = require('../models');

const getData = ({ fullName, phone, email, address }) => ({ fullName, phone, email, address });
const notFound = res => res.status(404).render('404', { title: 'Не найдено' });

// показать форму с ошибками
const showErrors = (res, errors, owner, action) =>
  res.status(400).render('owners/form', {
    title: 'Проверьте данные', owner, action, errors: errors.array().map(e => e.msg)
  });

exports.list = async (req, res) => {
  const owners = await Owner.findAll({ order: [['fullName', 'ASC']] });
  res.render('owners/index', { title: 'Хозяева', owners });
};

exports.show = async (req, res) => {
  const owner = await Owner.findByPk(req.params.id, { include: { model: Pet, as: 'pets' } });
  if (!owner) return notFound(res);
  res.render('owners/show', { title: owner.fullName, owner });
};

exports.createForm = (req, res) => {
  res.render('owners/form', { title: 'Новый хозяин', owner: {}, action: '/owners' });
};

exports.create = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return showErrors(res, errors, getData(req.body), '/owners');
  await Owner.create(getData(req.body));
  res.redirect('/owners');
};

exports.editForm = async (req, res) => {
  const owner = await Owner.findByPk(req.params.id);
  if (!owner) return notFound(res);
  res.render('owners/form', { title: 'Редактирование', owner, action: `/owners/${owner.id}/edit` });
};

exports.update = async (req, res) => {
  const owner = await Owner.findByPk(req.params.id);
  if (!owner) return notFound(res);
  const errors = validationResult(req);
  if (!errors.isEmpty()) return showErrors(res, errors, getData(req.body), `/owners/${owner.id}/edit`);
  await owner.update(getData(req.body));
  res.redirect(`/owners/${owner.id}`);
};

exports.remove = async (req, res) => {
  const owner = await Owner.findByPk(req.params.id);
  if (!owner) return notFound(res);
  await owner.destroy();
  res.redirect('/owners');
};