
import http from "node:http";
import readline from "node:readline";
import fs from "node:fs";



const DB_FILE = "./db.json";

let tasks = JSON.parse(fs.readFileSync(DB_FILE, "utf-8"));

let taskId = tasks.length > 0
  ? Math.max(...tasks.map(task => task.id)) + 1
  : 1;

function saveTasks() {
  fs.writeFileSync(DB_FILE, JSON.stringify(tasks, null, 2));
}



const hostname = "127.0.0.1";
const port = 3000;

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(tasks, null, 2));
});



const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: "server> ",
});

server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}`);
  console.log("Type 'help' to see available commands.\n");
  rl.prompt();
});



rl.on("line", (line) => {

  const input = line.trim();
  const [command, ...args] = input.split(" ");

  switch (command) {

   
    case "help":
      console.log(`
Available commands:

add <task>                 Add a new task
list                       Show all tasks
update <id> <new task>     Update a task
delete <id>                Delete a task
done <id>                  Mark task as completed
in-progress <id>           Mark task as in-progress
pending <id>               Mark task as pending
status                     Show server status
stop                       Stop the server
      `);
      break;


    case "add": {
      if (args.length === 0) {
        console.log("Usage: add <your task>");
        break;
      }

      const newTask = {
        id: taskId++,
        task: args.join(" "),
        status: "pending"
      };

      tasks.push(newTask);
      saveTasks();

      console.log(`Task added successfully!`);
      console.log(newTask);
      break;
    }


    case "list":
      if (tasks.length === 0) {
        console.log("No tasks found.");
      } else {
        console.table(tasks);
      }
      break;

    
    case "update": {
      const id = Number(args[0]);
      const newTaskName = args.slice(1).join(" ");

      if (!id || !newTaskName) {
        console.log("Usage: update <id> <new task>");
        break;
      }

      const task = tasks.find(t => t.id === id);

      if (!task) {
        console.log("Task not found.");
        break;
      }

      task.task = newTaskName;
      saveTasks();

      console.log("Task updated successfully!");
      break;
    }


    case "delete": {
      const id = Number(args[0]);

      if (!id) {
        console.log("Usage: delete <id>");
        break;
      }

      const existingTask = tasks.find(t => t.id === id);

      if (!existingTask) {
        console.log("Task not found.");
        break;
      }

      tasks = tasks.filter(t => t.id !== id);
      saveTasks();

      console.log(`Task ${id} deleted successfully!`);
      break;
    }


    case "done": {
      const id = Number(args[0]);

      const task = tasks.find(t => t.id === id);

      if (!task) {
        console.log("Task not found.");
        break;
      }

      task.status = "done";
      saveTasks();

      console.log("Task marked as completed!");
      break;
    }


    case "in-progress": {
      const id = Number(args[0]);

      const task = tasks.find(t => t.id === id);

      if (!task) {
        console.log("Task not found.");
        break;
      }

      task.status = "in-progress";
      saveTasks();

      console.log("Task marked as in-progress!");
      break;
    }


    case "pending": {
      const id = Number(args[0]);

      const task = tasks.find(t => t.id === id);

      if (!task) {
        console.log("Task not found.");
        break;
      }

      task.status = "pending";
      saveTasks();

      console.log("Task marked as pending!");
      break;
    }


    case "status":
      console.log(`Server running at http://${hostname}:${port}`);
      console.log(`Total tasks: ${tasks.length}`);
      break;


    case "stop":
      console.log("Shutting down server...");

      server.close(() => {
        rl.close();
        console.log("Server stopped.");
      });

      return;

    case "":
      break;

    default:
      console.log(`Unknown command: '${command}'. Type 'help' for options.`);
  }

  rl.prompt();
});
