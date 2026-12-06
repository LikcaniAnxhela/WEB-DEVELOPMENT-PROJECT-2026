-- StudySphere Sample Data
-- For development and testing only

USE studysphere;

INSERT INTO users (name, email, password_hash)
VALUES ('Test Student', 'student@example.com', 'TEST_ONLY');

SET @student_id = LAST_INSERT_ID();

INSERT INTO subjects (user_id, subject_name)
VALUES (@student_id, 'Web Systems Development');

SET @web_subject = LAST_INSERT_ID();

INSERT INTO subjects (user_id, subject_name)
VALUES (@student_id, 'Software Engineering');

SET @se_subject = LAST_INSERT_ID();

INSERT INTO tasks
(subject_id, title, description, deadline, priority, status)
VALUES
(@web_subject, 'HTML Assignment',
 'Complete the homepage layout',
 '2026-12-15', 'High', 'Pending'),

(@web_subject, 'CSS Styling',
 'Style the task management page',
 '2026-12-18', 'Medium', 'In Progress'),

(@se_subject, 'Requirements Document',
 'Prepare functional requirements',
 '2026-12-20', 'High', 'Completed');
