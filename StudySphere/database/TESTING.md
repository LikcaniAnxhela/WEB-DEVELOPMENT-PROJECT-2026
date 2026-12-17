# StudySphere Database Testing

## 1. Testing Overview

The purpose of database testing is to verify that the
StudySphere database correctly stores, retrieves, updates,
and deletes data while supporting task management,
filtering, and dashboard functionality.

## 2. Testing Environment

- Database Developer: Ema Caushaj
- Testing Date: December 17, 2026
- Database Management System: MySQL 8.4.13
- Database Tool: MySQL Workbench
- Environment: Localhost
- Database Name: studysphere

## 3. Database Initialization

The schema.sql and seed.sql scripts were executed
successfully without SQL errors.

The initial database contains:

| Table | Number of Records |
|---|---:|
| users | 1 |
| subjects | 2 |
| tasks | 3 |

All three tables were successfully created and populated
with sample data.

## 4. Functional Test Results

| Test ID | Test Case | Expected Result | Actual Result | Status |
|---|---|---|---|---|
| DB-01 | Database schema creation | Three tables created | Three tables created | PASS |
| DB-02 | Sample data insertion | 1 user, 2 subjects, 3 tasks | All records inserted | PASS |
| DB-03 | Retrieve user tasks | Three tasks with subject names | Three tasks retrieved | PASS |
| DB-04 | Dashboard statistics | 3 total, 1 pending, 1 in progress, 1 completed | Correct statistics and 33.33% completion | PASS |
| DB-05 | Filter by priority | Two high-priority tasks | Two tasks retrieved | PASS |
| DB-06 | Filter by status | One pending task | One task retrieved | PASS |
| DB-07 | Filter by subject | Two Web Systems Development tasks | Two tasks retrieved | PASS |
| DB-08 | Upcoming deadlines | CSS Styling | CSS Styling retrieved | PASS |
| DB-09 | Overdue deadlines | HTML Assignment | HTML Assignment retrieved | PASS |
| DB-10 | Create task | New task inserted | Database Testing task created | PASS |
| DB-11 | Update task | Status, priority and deadline updated | All three fields updated | PASS |
| DB-12 | User ownership check | No unauthorized update | 0 affected rows; task unchanged | PASS |
| DB-13 | Delete task | Temporary task removed | Task removed; three original tasks remain | PASS |

Deadline test results are based on the testing date
of December 17, 2026.

## 5. Dashboard Verification

The dashboard statistics query returned the following
results using the original sample data:

| Metric | Result |
|---|---:|
| Total Tasks | 3 |
| Pending Tasks | 1 |
| In Progress Tasks | 1 |
| Completed Tasks | 1 |
| Completion Percentage | 33.33% |

## 6. User Ownership Verification

An attempt was made to update a task using a user ID
that did not match the task owner's ID.

The query affected zero rows, and the original task
status remained unchanged.

This confirms that the tested UPDATE query correctly
applies the user ownership condition.

Application-level authorization must also be enforced
through authenticated PHP sessions and prepared statements.

## 7. Testing Summary

- Total Test Cases: 13
- Passed: 13
- Failed: 0
- Pass Rate: 100%

All executed database test cases produced the expected
results. The temporary task created during CRUD testing
was removed, preserving the original sample data.

## 8. Remaining Testing

The following areas require further testing during
backend integration:

- PHP and MySQL connection
- User registration and login
- Password hashing and verification
- Prepared statement integration
- Application-level authorization
- Foreign key and constraint validation
- Unauthorized read, insert and delete operations
- Empty dashboard results
- Standalone subject retrieval query
- Frontend and backend data synchronization

## 9. Conclusion

The initial StudySphere database structure and tested
SQL operations function correctly in the local MySQL
environment. The database is ready for the next stage
of backend integration and application-level testing.
