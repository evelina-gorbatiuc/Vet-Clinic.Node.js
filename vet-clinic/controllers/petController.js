const { Op } = require('sequelize');
const { validationResult } = require('express-validator');
const { Owner, Pet } = require('../models');

const include = { model: Owner, as: 'owner' };
const getData = ({ name, species, breed, age, weight, ownerId }) =>
  ({ name, species, breed, age, weight, ownerId: Number(ownerId) });
const unique = field => Pet.findAll({ attributes: [field], group: [field], raw: true });

const showForm = async (res, pet, action, errors = []) => {
  const owners = await Owner.findAll();
  res.status(errors.length ? 400 : 200)
    .render('pets/form', { title: 'Питомец', pet, action, owners, errors });
};

const withPet = handler => async (req, res) => {
  const pet = await Pet.findByPk(req.params.id, { include });
  if (!pet) return res.status(404).render('404', { title: 'Не найдено' });
  await handler(req, res, pet);
};

exports.list = async (req, res) => {
  const { search = '', species = '', breed = '', sort = '' } = req.query;

  const where = {};
  if (search) where.name = { [Op.iLike]: `%${search}%` };
  if (species) where.species = species;
  if (breed) where.breed = breed;

  let order = [['name', 'ASC']];
  if (sort === 'age_asc') order = [['age', 'ASC']];
  if (sort === 'age_desc') order = [['age', 'DESC']];

  res.render('pets/index', {
    title: 'Питомцы',
    pets: await Pet.findAll({ where, order, include }),
    filters: { search, species, breed, sort },
    speciesList: await unique('species'),
    breedList: await unique('breed')
  });
};

exports.show = withPet((req, res, pet) => res.render('pets/show', { title: pet.name, pet }));

exports.createForm = (req, res) => showForm(res, {}, '/pets');

exports.create = async (req, res) => {
  const errors = validationResult(req).array().map(e => e.msg);
  if (errors.length) return showForm(res, getData(req.body), '/pets', errors);

  const pet = await Pet.create(getData(req.body));
   const data = {
    name: pet.name,
    admin: req.session.user.name,
    date: new Date().toLocaleString('ru-RU')
  };
  setTimeout(() => req.app.get('io').emit('newPet', data), 1000);
  res.redirect('/pets');
};

exports.editForm = withPet((req, res, pet) => showForm(res, pet, `/pets/${pet.id}/edit`));

exports.update = withPet(async (req, res, pet) => {
  const errors = validationResult(req).array().map(e => e.msg);
  if (errors.length) return showForm(res, getData(req.body), `/pets/${pet.id}/edit`, errors);
  await pet.update(getData(req.body));
  res.redirect(`/pets/${pet.id}`);
});

exports.remove = withPet(async (req, res, pet) => {
  await pet.destroy();
  res.redirect('/pets');
});