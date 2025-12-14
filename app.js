const express = require('express');
const path = require('path');
const { dbMiddleware } = require('./bin/db');

const indexRouter = require('./routes/index');
const menuRouter = require('./routes/menu');
const aboutRouter = require('./routes/about');
const commentsRouter = require('./routes/comments');

const app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug');

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(dbMiddleware);

// routes
app.use('/', indexRouter);
app.use('/menu', menuRouter);
app.use('/about', aboutRouter);
app.use('/comments', commentsRouter);

// catch 404 and render error page (no http-errors dependency)
app.use(function (req, res, next) {
  res.status(404);
  res.render('error', {
    message: 'Not Found',
    error: req.app.get('env') === 'development' ? { status: 404 } : {}
  });
});

// error handler
app.use(function (err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
