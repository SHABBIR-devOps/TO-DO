const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();
app.use(cors());

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" },
});

let todos = [];

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // Send current todos
  socket.emit("loadTodos", todos);

  // Add new todo
  socket.on("addTodo", (todo) => {
    todos.push(todo);
    io.emit("loadTodos", todos);
  });

  // Delete todo
  socket.on("deleteTodo", (id) => {
    todos = todos.filter((t) => t.id !== id);
    io.emit("loadTodos", todos);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

server.listen(5000, () => {
  console.log("server is ok & running 5000");
});
