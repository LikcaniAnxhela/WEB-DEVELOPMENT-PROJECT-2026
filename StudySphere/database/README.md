# StudySphere Database

## Overview

The StudySphere database uses MySQL to store user accounts,
subjects, and academic tasks. It supports task management,
deadline tracking, filtering, and dashboard statistics.

## Database Tables

- **users:** Stores student account information.
- **subjects:** Stores subjects associated with each student.
- **tasks:** Stores assignments, descriptions, deadlines,
  priorities, and completion statuses.

## Database Relationships

- One user can have multiple subjects.
- One subject can have multiple tasks.
- Each subject belongs to exactly one user.
- Each task belongs to exactly one subject.
- Foreign key constraints maintain referential integrity.
- ON DELETE CASCADE is used for both foreign key relationships.

## Entity Relationship Diagram

![StudySphere ERD](StudySphere_ERD.drawio.png)

The editable diagram is available in `StudySphere_ERD.drawio`.

## Database Files

- `schema.sql`: Creates the database, tables, and relationships.
- `seed.sql`: Inserts sample data for development and testing.
- `queries.sql`: Contains SQL queries for task management,
  filtering, deadline tracking, and dashboard statistics.
- `TESTING.md`: Documents database testing and results.
- `StudySphere_ERD.drawio`: Editable database diagram.
- `StudySphere_ERD.drawio.png`: Exported database diagram.

## Setup Instructions

1. Start the MySQL server.
2. Open phpMyAdmin or MySQL Workbench.
3. Execute `schema.sql`.
4. Execute `seed.sql` once to populate the database.
5. Review and execute the relevant queries in `queries.sql`
   using the appropriate test values.

The sample account is not intended for authentication.
The sample data is intended for local development and testing.

## Supported Database Operations

- Create, retrieve, update, and delete tasks (CRUD).
- Retrieve tasks together with their associated subjects.
- Filter tasks by priority, status, and subject.
- Identify upcoming and overdue deadlines.
- Calculate task completion percentages.
- Retrieve dashboard statistics.
- Restrict task operations using user ownership conditions.

## Database Testing

The database was tested locally using MySQL 8.4
and MySQL Workbench on December 17, 2026.

The following operations were successfully tested:

- Database and table creation.
- Sample data insertion and retrieval.
- SQL JOIN operations.
- Dashboard statistics and completion percentage.
- Task filtering.
- Upcoming and overdue deadline queries.
- Task creation, retrieval, update, and deletion.
- User ownership conditions for task updates.

Detailed testing results are available in `TESTING.md`.

## Current Progress

- Database schema implemented.
- Primary and foreign key relationships defined.
- Sample data prepared and tested.
- Task management queries implemented and tested.
- Dashboard statistics queries implemented and tested.
- Entity Relationship Diagram completed.
- Database documentation updated.

## Next Steps

- Integrate database queries with the PHP backend.
- Implement secure user authentication.
- Use prepared statements for database operations.
- Validate user ownership through authenticated sessions.
- Perform frontend, backend, and database integration testing.
