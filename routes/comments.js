const express = require('express');
const router = express.Router();

// GET: list comments + show form
router.get('/', (req, res, next) => {
  const sql = 'SELECT id, name, message, created_at FROM comments ORDER BY created_at DESC';
  req.db.query(sql, (err, rows) => {
    if (err) {
      return next(err);
    }
    res.render('comments', {
      title: 'Comments',
      comments: rows
    });
  });
});

// POST: add a new comment
router.post('/', (req, res, next) => {
  const { name, message } = req.body;

  if (!name || !message) {
    // simple validation
    return res.redirect('/comments');
  }

  const sql = 'INSERT INTO comments (name, message) VALUES (?, ?)';
  req.db.query(sql, [name, message], (err) => {
    if (err) {
      return next(err);
    }
    res.redirect('/comments');
  });
});

module.exports = router;
