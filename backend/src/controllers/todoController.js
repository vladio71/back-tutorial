import * as todoService from '../services/todoService.js';

export const getAll = async (req, res) => {
  try {
    const todos = await todoService.getAllTodos(req.userId);
    res.status(200).json(todos);
  } catch (error) {
    res.status(500).json({ message: 'Something went wrong' });
  }
};

export const create = async (req, res) => {
  const { title } = req.body;

  if (title === undefined) {
    return res.status(400).json({ message: 'Title is required' });
  }

  try {
    const todo = await todoService.createTodo(req.userId, { title });
    res.status(201).json(todo);
  } catch (error) {
    const status = error.status || 500;
    res.status(status).json({ message: error.message || 'Something went wrong' });
  }
};

export const update = async (req, res) => {
  const { id } = req.params;
  const { title, completed } = req.body;

  if (title === undefined && completed === undefined) {
    return res.status(400).json({ message: 'At least one field (title or completed) must be provided' });
  }

  try {
    const todo = await todoService.updateTodo(req.userId, id, { title, completed });
    res.status(200).json(todo);
  } catch (error) {
    const status = error.status || 500;
    res.status(status).json({ message: error.message || 'Something went wrong' });
  }
};

export const remove = async (req, res) => {
  const { id } = req.params;

  try {
    await todoService.deleteTodo(req.userId, id);
    res.status(204).send();
  } catch (error) {
    const status = error.status || 500;
    res.status(status).json({ message: error.message || 'Something went wrong' });
  }
};
