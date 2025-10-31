const express = require('express');
const bodyParser = require('body-parser');
const pool = require('./db');
const path = require('path');

const app = express();

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Serve homepage
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/index.html'));
});

// Add Book
app.post('/add_book', async (req, res) => {
  const { title, author, category } = req.body;
  await pool.query(
    'INSERT INTO books (title, author, category) VALUES ($1, $2, $3)',
    [title, author, category]
  );
  res.redirect('/');
});

// Issue Book
app.post('/issue_book', async (req, res) => {
  const { student_id, book_id } = req.body;
  await pool.query(
    'INSERT INTO issuerecords (student_id, book_id) VALUES ($1, $2)',
    [student_id, book_id]
  );
  await pool.query('UPDATE books SET status = $1 WHERE book_id = $2', ['issued', book_id]);
  res.redirect('/');
});

// Return Book
app.post('/return_book', async (req, res) => {
  const { issue_id } = req.body;
  await pool.query('UPDATE issuerecords SET return_date = CURRENT_DATE WHERE issue_id = $1', [issue_id]);
  res.redirect('/');
});

// Add Student
app.post('/add_student', async (req, res) => {
  const { name, department, email } = req.body;
  await pool.query(
    'INSERT INTO students (name, department, email) VALUES ($1, $2, $3)',
    [name, department, email]
  );
  res.redirect('/');
});

// Fetch all students
app.get('/students', async (req, res) => {
    const result = await pool.query('SELECT * FROM students ORDER BY student_id ASC');
    res.json(result.rows);
  });
  
  // Fetch all books
  app.get('/books', async (req, res) => {
    const result = await pool.query('SELECT * FROM books ORDER BY book_id ASC');
    res.json(result.rows);
  });
  
  // Fetch all issued records
  app.get('/issued', async (req, res) => {
    const result = await pool.query(`
      SELECT ir.issue_id, s.name AS student_name, b.title AS book_title, ir.issue_date, ir.return_date
      FROM issuerecords ir
      JOIN students s ON ir.student_id = s.student_id
      JOIN books b ON ir.book_id = b.book_id
      ORDER BY ir.issue_id DESC
    `);
    res.json(result.rows);
  });
  

const PORT = 3000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));

