import express from "express";
import cors from "cors";

const PORT=3000
const app = express();
const todos = [];
console.log("todostodos",todos)

// Middleware
app.use(cors());
app.use(express.json());

app.get("/",(req,res)=>{
res.send(todos)
})

app.post("/addTodo", (req, res) => {
  const { todo } = req.body;

  if (!todo) {
    return res.status(400).json({
      success: false,
      message: "Todo is required",
    });
  }

  todos.push(todo);

  res.status(201).json({
    success: true,
    message: "Todo added successfully",
    data: todos,
  });
});

app.put("/update", (req, res) => {
  const { index, todo } = req.body;

  if (index === undefined || !todo) {
    return res.status(400).json({
      success: false,
      message: "Index and todo are required",
    });
  }

  if (index < 0 || index >= todos.length) {
    return res.status(404).json({
      success: false,
      message: "Todo not found",
    });
  }

  todos[index] = todo;

  res.json({
    success: true,
    message: "Todo updated successfully",
    data: todos,
  });
});

// app.delete("/delete/:id", (req, res) => {
//   const id = Number(req.params.id);

//   if (id < 0 || id >= todos.length) {
//     return res.status(404).json({
//       success: false,
//       message: "Todo not found",
//     });
//   }

//   const deletedTodo = todos.splice(id, 1);

//   res.json({
//     success: true,
//     message: "Deleted successfully",
//     deletedTodo,
//     data: todos,
//   });
// });

// app.delete("/delete", (req, res) => {
//   const { index } = req.body;

//   if (index === undefined) {
//     return res.status(400).json({
//       success: false,
//       message: "Index is required",
//     });
//   }

//   if (index < 0 || index >= todos.length) {
//     return res.status(404).json({
//       success: false,
//       message: "Todo not found",
//     });
//   }

//   const deletedTodo = todos.splice(index, 1);

//   res.json({
//     success: true,
//     message: "Todo deleted successfully",
//     deletedTodo,
//     data: todos,
//   });
// });

app.delete("/delete/:index", (req, res) => {
  const index = Number(req.params.index);

  if (index < 0 || index >= todos.length) {
    return res.status(404).json({
      success: false,
      message: "Todo not found",
    });
  }

  const deletedTodo = todos.splice(index, 1);

  res.json({
    success: true,
    message: "Deleted successfully",
    deletedTodo,
    data: todos,
  });
});

app.listen(PORT, () => {
  console.log("Server started on port",PORT);
});