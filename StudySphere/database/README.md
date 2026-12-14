# StudySphere Database

## Overview

The StudySphere database uses MySQL to store user accounts,
subjects, and academic tasks.

## Database Tables

- **users:** Stores student account information.
- **subjects:** Stores subjects associated with each student.
- **tasks:** Stores assignments, deadlines, priorities,
  and completion statuses.

## Database Relationships

- One user can have multiple subjects.
- One subject can have multiple tasks.

## Database Files

- `schema.sql`: Creates the database, tables, and relationships.
- `seed.sql`: Inserts sample data for development and testing.

## Setup Instructions

1. Start the MySQL server.
2. Open phpMyAdmin or MySQL Workbench.
3. Execute `schema.sql`.
4. Execute `seed.sql` once to populate the database.

The sample account is not intended for authentication.

## Current Progress

- Initial database schema created.
- Primary and foreign key relationships defined.
- Sample data prepared.

## Next Steps

- Test the database locally.
- Connect the database to the PHP backend.
- Implement secure user authentication.
- Test task management operations and user access control.
