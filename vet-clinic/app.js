require('dotenv').config();
const http = require('http');
const { Server } = require('socket.io');
const fs = require('fs');
const morgan = require('morgan');
const express = require('express');
const path = require('path');
const { sequelize } = require('./models');
const session = require('express-session');
const { notFound, errorHandler } = require('./middleware/errors');

const app = express();
const server = http.createServer(app);
app.set('io', new Server(server));
fs.mkdirSync(path.join(__dirname, 'logs'), { recursive: true });
const logFile = fs.createWriteStream(path.join(__dirname, 'logs', 'access.log'), { flags: 'a' });
const format = ':method :url | :status | :response-time ms';

app.use(morgan(format));               
app.use(morgan(format, { stream: logFile })); 

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false
}));
app.use((req, res, next) => {
  res.locals.currentUser = req.session.user;
  next();
});
app.use('/', require('./routes/auth'));

app.use('/', require('./routes/index'));
app.use('/owners', require('./routes/owners'));
app.use('/pets', require('./routes/pets'));
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 3000;

sequelize.sync()
  .then(() => server.listen(PORT, () => console.log(`http://localhost:${PORT}`)))
  .catch(err => console.error(err.message));