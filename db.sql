DROP TABLE IF EXISTS issuerecords;
DROP TABLE IF EXISTS books;
DROP TABLE IF EXISTS students;


CREATE TABLE students (
    student_id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    department VARCHAR(100),
    email VARCHAR(100) UNIQUE NOT NULL
);

CREATE TABLE books (
    book_id SERIAL PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    author VARCHAR(100),
    category VARCHAR(100),
    status VARCHAR(20) DEFAULT 'available'
);

CREATE TABLE issuerecords (
    issue_id SERIAL PRIMARY KEY,
    student_id INT REFERENCES students(student_id) ON DELETE CASCADE,
    book_id INT REFERENCES books(book_id) ON DELETE CASCADE,
    issue_date DATE DEFAULT CURRENT_DATE,
    return_date DATE
);





INSERT INTO students (name, department, email)
VALUES ('vishwa', 'Computer Science', 'john@example.com');

INSERT INTO books (title, author, category)
VALUES ('Database Systems', 'Elmasri', 'Education');



SELECT * FROM students;
SELECT * FROM books;
SELECT * FROM issuerecords;












