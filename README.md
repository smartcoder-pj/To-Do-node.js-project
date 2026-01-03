Node.js CLI To-Do Application
A lightweight Command-Line To-Do Application built with Node.js, designed to manage tasks directly from the terminal. The application persists data using a local JSON file and supports basic task management operations such as adding, listing, and deleting tasks.
Table of Contents
1.Overview
2.Features
3.Technology Stack
4.How It Works
5.Installation
6.Usage
7.Data Storage
8.Project Structure
9.Error Handling
10.Limitations
11.Future Enhancements
12.License

Overview
This project is a simple command-line To-Do manager built using Node.js. It demonstrates file handling, command-line argument parsing, and modular JavaScript functions without relying on external libraries or databases.
Features
Add new tasks from the command line
List all saved tasks with completion status
Delete tasks by index
Persistent storage using a JSON file
Simple and user-friendly CLI interface
No external dependencies

Technology Stack
Node.js
JavaScript (ES6) & File System (fs module)

How It Works
Tasks are stored in a local tasks.json file.
The application reads from and writes to this file using Node.js file system operations.
Commands are passed via process.argv.
Installation
Clone the repository
git clone https://github.com/your-username/node-cli-todo.git
Navigate to the project directory
cd node-cli-todo
Ensure Node.js is installed
node -v
Usage
Run the application using the following commands:
Add a Task
node todo.js add "Complete Node.js assignment"
List All Tasks
node todo.js list
Delete a Task
node todo.js delete 1

Data Storage
Tasks are stored in a file named tasks.json
File format:
[
  {
    "task": "Sample Task",
    "done": false
  }
]


Project Structure
node-cli-todo/
├── todo.js
├── tasks.json
└── README.md

Error Handling
Displays a warning for invalid task numbers
Handles empty task lists gracefully
Automatically creates task storage when missing
Limitations
No task update or completion toggle
No user authentication
Single-user local storage only
Future Enhancements
Mark tasks as completed
Edit existing tasks
Use a database instead of JSON
Convert to an npm package
Add unit tests

License

This project is licensed under the MIT License.

Presented by:
Pooja,J (smartcoder-pj)
Github repository project-Documentation
To-Do node.js project-README.md


                                                  ----END OF DOCUMENTAION---
