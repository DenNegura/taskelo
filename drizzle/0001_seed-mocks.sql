-- 0001_seed-mocks.sql
-- Custom SQL migration file, put your code below!
INSERT
OR IGNORE INTO users (name, email, role)
VALUES
    ('Alice', 'alice@example.com', 'developer'),
    ('Bob', 'bob@example.com', 'tester'),
    ('Carol', 'carol@example.com', 'manager');

--> statement-breakpoint
INSERT
OR IGNORE INTO tasks (
    user_id,
    title,
    description,
    status,
    priority,
    due_date
)
VALUES
    (
        (
            SELECT
                id
            FROM
                users
            WHERE
                email = 'alice@example.com'
        ),
        'Setup project',
        'Init repo & CI',
        'in_progress',
        3,
        NULL
    ),
    (
        (
            SELECT
                id
            FROM
                users
            WHERE
                email = 'alice@example.com'
        ),
        'Drizzle models',
        'Define schema',
        'todo',
        2,
        NULL
    ),
    (
        (
            SELECT
                id
            FROM
                users
            WHERE
                email = 'bob@example.com'
        ),
        'Write tests',
        'Unit/integration',
        'todo',
        4,
        NULL
    ),
    (
        (
            SELECT
                id
            FROM
                users
            WHERE
                email = 'carol@example.com'
        ),
        'Plan sprint',
        'Grooming & board',
        'done',
        1,
        NULL
    );