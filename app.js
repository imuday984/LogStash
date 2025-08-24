const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.json());

let todos = [
    { id: 1, title: "Market se doodh laane ka" },
    { id: 2, title: "Phase 0 complete karne ka" }
];

app.get('/todos', (req, res) => {
    res.json(todos);
});

app.get('/todos/:id', (req, res) => {
    const todo = todos.find(t => t.id === parseInt(req.params.id));
    if (!todo) return res.status(404).send('Todo not found');
    res.json(todo);

});

app.post('/todos', (req, res) => {
    const newTodo = {
        id: todos.length + 1,
        title: req.body.title
    };
    todos.push(newTodo);
    res.status(201).json(newTodo);
});

app.put('/todos/:id', (req, res) => {
    const todo = todos.find(t => t.id === parseInt(req.params.id));
    if (!todo) return res.status(404).send('Todo not found');
    todo.title = req.body.title;
    res.json(todo);
});

app.delete('/todos/:id', (req, res) => {
    const todoIndex = todos.findIndex(t => t.id === parseInt(req.params.id));
    if (todoIndex === -1) return res.status(404).send('Todo not found');
    const deletedTodo = todos.splice(todoIndex, 1);
    res.json(deletedTodo);
});


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});    