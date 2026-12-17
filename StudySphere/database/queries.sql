-- StudySphere Database Queries
-- Task management, filtering and dashboard statistics
-- Database Developer: Ema Caushaj

USE studysphere;

-- The following IDs and values are examples for local testing.
-- In PHP, use prepared statements and the authenticated user ID.
-- Execute individual queries as needed, not the entire file.

-- 1. Retrieve all tasks belonging to a user
SELECT
    t.task_id,
    t.title,
    s.subject_name,
    t.deadline,
    t.priority,
    t.status
FROM tasks t
JOIN subjects s ON t.subject_id = s.subject_id
WHERE s.user_id = 1
ORDER BY t.deadline ASC;


-- 2. Retrieve subjects belonging to a user
SELECT subject_id, subject_name
FROM subjects
WHERE user_id = 1
ORDER BY subject_name ASC;


-- 3. Dashboard statistics and completion percentage
SELECT
    COUNT(*) AS total_tasks,
    COUNT(CASE WHEN t.status = 'Pending'
        THEN 1 END) AS pending_tasks,
    COUNT(CASE WHEN t.status = 'In Progress'
        THEN 1 END) AS in_progress_tasks,
    COUNT(CASE WHEN t.status = 'Completed'
        THEN 1 END) AS completed_tasks,
    COALESCE(
        ROUND(
            100.0 * COUNT(CASE WHEN t.status = 'Completed'
                THEN 1 END) / NULLIF(COUNT(*), 0), 2
        ), 0
    ) AS completion_percentage
FROM tasks t
JOIN subjects s ON t.subject_id = s.subject_id
WHERE s.user_id = 1;


-- 4. Filter tasks by priority
SELECT t.*, s.subject_name
FROM tasks t
JOIN subjects s ON t.subject_id = s.subject_id
WHERE s.user_id = 1
AND t.priority = 'High';


-- 5. Filter tasks by status
SELECT t.*, s.subject_name
FROM tasks t
JOIN subjects s ON t.subject_id = s.subject_id
WHERE s.user_id = 1
AND t.status = 'Pending';


-- 6. Filter tasks by subject
SELECT t.*, s.subject_name
FROM tasks t
JOIN subjects s ON t.subject_id = s.subject_id
WHERE s.user_id = 1
AND s.subject_id = 1;


-- 7. Upcoming tasks within the next 7 days
SELECT t.*, s.subject_name
FROM tasks t
JOIN subjects s ON t.subject_id = s.subject_id
WHERE s.user_id = 1
AND t.deadline BETWEEN CURDATE()
    AND DATE_ADD(CURDATE(), INTERVAL 7 DAY)
AND t.status != 'Completed'
ORDER BY t.deadline ASC;


-- 8. Overdue tasks
SELECT t.*, s.subject_name
FROM tasks t
JOIN subjects s ON t.subject_id = s.subject_id
WHERE s.user_id = 1
AND t.deadline < CURDATE()
AND t.status != 'Completed'
ORDER BY t.deadline ASC;


-- 9. Create a new task
-- Verify that the selected subject belongs to the user.
INSERT INTO tasks
    (subject_id, title, description, deadline, priority, status)
SELECT
    subject_id,
    'Database Testing',
    'Test CRUD operations',
    '2026-12-25',
    'High',
    'Pending'
FROM subjects
WHERE subject_id = 1
AND user_id = 1;


-- 10. Update an existing task
-- Only update tasks belonging to the authenticated user.
UPDATE tasks t
JOIN subjects s ON t.subject_id = s.subject_id
SET
    t.status = 'Completed',
    t.priority = 'Medium',
    t.deadline = '2026-12-28'
WHERE t.task_id = 4
AND s.user_id = 1;


-- 11. Delete an existing task
-- Only delete tasks belonging to the authenticated user.
DELETE t
FROM tasks t
JOIN subjects s ON t.subject_id = s.subject_id
WHERE t.task_id = 4
AND s.user_id = 1;
