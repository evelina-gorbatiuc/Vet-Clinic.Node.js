const { Pet } = require('../models');

exports.show = async (req, res) => {
  const total = await Pet.count();
  const bySpecies = await Pet.count({ group: ['species'] });
  const avg = await Pet.aggregate('weight', 'avg');
  const oldest = await Pet.findOne({ order: [['age', 'DESC']] });

  res.render('statistics', {
    title: 'Статистика', total, bySpecies, oldest,
    avgWeight: Number(avg || 0).toFixed(1)
  });
};