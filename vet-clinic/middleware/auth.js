exports.isAuthenticated = (req, res, next) => {
  if (req.session.user) return next();
  res.status(401).render('auth/login', { title: 'Вход', errors: ['Сначала войдите'], data: {} });
};

exports.isAdmin = (req, res, next) => {
  if (req.session.user.role === 'admin') return next();
  res.status(403).render('403', { title: 'Доступ запрещён' });
};