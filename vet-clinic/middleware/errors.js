exports.notFound = (req, res) => {
  res.status(404).render('404', { title: 'Не найдено' });
};

exports.errorHandler = (err, req, res, next) => {
  console.error(err);

  if (err.name === 'SequelizeUniqueConstraintError') {
    return res.status(409).render('error', { title: 'Конфликт', message: 'Такое значение уже существует' });
  }
  if (err.name === 'SequelizeValidationError') {
    return res.status(400).render('error', { title: 'Ошибка', message: 'Некорректные данные' });
  }
  res.status(500).render('error', { title: 'Ошибка', message: 'Внутренняя ошибка сервера' });
};