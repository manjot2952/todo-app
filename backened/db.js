// db.js
const mongoose = require("mongoose");

mongoose.connect("mongodb://localhost:27017/todo");

const todoSchema = mongoose.Schema({
  title: String,
  description: String,
  completed: Boolean,
});

// force "todo" collection
const todo = mongoose.model("todo", todoSchema, "todo");

module.exports = { todo };
