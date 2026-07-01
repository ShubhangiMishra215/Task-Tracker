# Task Tracker CLI

A simple command-line task tracker built with Node.js as part of the [roadmap.sh backend projects](https://roadmap.sh/projects/task-tracker). Tasks are stored locally in a `tasks.json` file — no database or external dependencies required.

## Requirements

- Node.js installed on your machine

## Usage

Run the CLI using:

```bash
node task-cli <command> [arguments]
```

## Commands

### Add a new task
```bash
node task-cli add "Buy groceries"
```
Output: `Task added successfully (ID: 1)`

### List all tasks
```bash
node task-cli list
```

### List tasks by status
```bash
node task-cli list todo
node task-cli list in-progress
node task-cli list done
```

### Update a task's description
```bash
node task-cli update 1 "Buy groceries and cook dinner"
```

### Delete a task
```bash
node task-cli delete 1
```

### Mark a task as in progress
```bash
node task-cli mark-in-progress 1
```

### Mark a task as done
```bash
node task-cli mark-done 1
```

## Task Properties

Each task is stored with the following fields:

| Field       | Description                                  |
|-------------|-----------------------------------------------|
| `id`        | Unique numeric identifier                     |
| `description` | Task text                                   |
| `status`    | One of: `todo`, `in-progress`, `done`         |
| `createdAt` | ISO timestamp of creation                     |
| `updatedAt` | ISO timestamp of last update                  |

## Data Storage

Tasks are saved to a `tasks.json` file in the project's working directory. If the file doesn't exist yet, it's created automatically on the first `add`.

## Error Handling

The CLI validates input and reports clear errors for:
- Missing task ID (`update`, `delete`, `mark-done`, `mark-in-progress`)
- Missing task description (`add`, `update`)
- Invalid status filter passed to `list`
- Task ID not found in `tasks.json`
- Unknown/unrecognized commands

## What I Learned

This project was a hands-on introduction to Node.js fundamentals without any framework:

- Parsing CLI arguments with `process.argv`
- Reading and writing JSON files with `fs.readFileSync` / `fs.writeFileSync`
- Handling missing files gracefully with `fs.existsSync`
- Using `Array.prototype.findIndex()` vs `.map()` correctly
- Generating unique IDs with `Math.max()` and the spread operator
- Debugging silent bugs caused by `undefined` values and `NaN` comparisons
- Writing defensive guard clauses to prevent data corruption from missing arguments