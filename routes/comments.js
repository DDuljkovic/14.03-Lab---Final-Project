const express = require('express');
const router = express.Router();

function ensureCommentsTable(db, cb) {
  const createSql = `
    CREATE TABLE IF NOT EXISTS comments (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      message TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `;
  db.query(createSql, cb);
}

router.get('/', (req, res, next) => {
  ensureCommentsTable(req.db, (err) => {
    if (err) {
      return res.status(200).render('comments', {
        title: 'Comments',
        comments: [],
        dbError:
          "Error"
      });
    }

    const sql = 'SELECT id, name, message, created_at FROM comments ORDER BY created_at DESC';
    req.db.query(sql, (err2, rows) => {
      if (err2) return next(err2);

      res.render('comments', {
        title: 'Comments',
        comments: rows,
        dbError: null
      });
    });
  });
});

router.post('/', (req, res, next) => {
  const { name, message } = req.body;

  if (!name || !message) {
    return res.redirect('/comments');
  }

  ensureCommentsTable(req.db, (err) => {
    if (err) {
      return res.status(200).render('comments', {
        title: 'Comments',
        comments: [],
        dbError:
          "Couldn't save your comment because the database table can't be created automatically."
      });
    }

    const sql = 'INSERT INTO comments (name, message) VALUES (?, ?)';
    req.db.query(sql, [name, message], (err2) => {
      if (err2) return next(err2);
      res.redirect('/comments');
    });
  });
});

module.exports = router;

router.post('/delete/:id', (req, res, next) => {
  const { id } = req.params;

  const sql = 'DELETE FROM comments WHERE id = ?';
  req.db.query(sql, [id], (err) => {
    if (err) return next(err);
    res.redirect('/comments');
  });
});
