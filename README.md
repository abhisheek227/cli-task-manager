# Task Manager (Node.js)

A lightweight, zero-dependency interactive CLI task manager built with Node.js. It persists tasks to a local JSON file (`db.json`) and exposes an HTTP server that serves the current task list as JSON.

- **Project URL:** https://roadmap.sh/projects/task-tracker
- **Repository:** https://github.com/abhisheek227/cli-task-manager

## Features

- Interactive command-line prompt (`server> `) for managing tasks
- Create, list, update, and delete tasks
- Track task status (`pending`, `in-progress`, `done`)
- Persistent storage using `db.json`
- Built-in HTTP server returning all tasks in JSON format
- Zero external dependencies (uses Node.js built-in `http`, `readline`, and `fs` modules)

## Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended, with ES module support)

## Getting Started

1. Clone the repository and navigate to the project directory:

   ```bash
   git clone https://github.com/abhisheek227/cli-task-manager.git
   cd cli-task-manager
   ```

2. Ensure `db.json` exists in the project root (initialized with `[]` if starting fresh).

3. Start the server and interactive CLI:

   ```bash
   node server.js
   ```

   You should see:

   ```text
   Server running at http://127.0.0.1:3000
   Type 'help' to see available commands.

   server>
   ```

## CLI Commands

| Command | Description |
| --- | --- |
| `add <task>` | Add a new task (default status: `pending`) |
| `list` | Display all tasks in a table |
| `update <id> <new task>` | Update the description of an existing task |
| `delete <id>` | Delete a task by ID |
| `done <id>` | Mark a task as `done` |
| `in-progress <id>` | Mark a task as `in-progress` |
| `pending <id>` | Mark a task as `pending` |
| `status` | Show the server URL and total task count |
| `help` | Display the list of available commands |
| `stop` | Gracefully shut down the HTTP server and exit |

### Example Session

```text
server> add Write project documentation
Task added successfully!
{ id: 2, task: 'Write project documentation', status: 'pending' }
server> in-progress 2
Task marked as in-progress!
server> list
server> done 2
Task marked as completed!
server> stop
Shutting down server...
Server stopped.
```

## HTTP API

While the CLI is running, an HTTP server listens on `http://127.0.0.1:3000`. Any request returns the current list of tasks as JSON:

```bash
curl http://127.0.0.1:3000
```

Example response:

```json
[
  {
    "id": 1,
    "task": "new",
    "status": "done"
  }
]
```

## Data Storage

Tasks are stored in `db.json` as a JSON array of task objects:

```json
[
  {
    "id": 1,
    "task": "Example task",
    "status": "pending"
  }
]
```

## Project Structure

```text
.
├── db.json       # JSON file used for task persistence
├── package.json  # Project metadata
├── server.js     # HTTP server and interactive CLI implementation
└── README.md     # Project documentation
```

## License

ISC
