import mongoose from 'mongoose';
import Todo from '../models/Todo.js';

const validateObjectId = (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    const err = new Error('Invalid todo ID');
    err.status = 400;
    throw err;
  }
};

export const getAllTodos = async (userId) => {
  return Todo.find({ user: userId }).sort({ createdAt: -1 });
};

export const createTodo = async (userId, { title }) => {
  if (!title || typeof title !== 'string' || !title.trim()) {
    const err = new Error('Title is required and must be a non-empty string');
    err.status = 400;
    throw err;
  }

  return Todo.create({ title: title.trim(), user: userId });
};

export const updateTodo = async (userId, todoId, data) => {
  validateObjectId(todoId);

  const { title, completed } = data;

  if (title !== undefined && (typeof title !== 'string' || !title.trim())) {
    const err = new Error('Title must be a non-empty string');
    err.status = 400;
    throw err;
  }

  if (completed !== undefined && typeof completed !== 'boolean') {
    const err = new Error('Completed must be a boolean');
    err.status = 400;
    throw err;
  }

  const todo = await Todo.findOneAndUpdate(
    { _id: todoId, user: userId },
    { ...(title && { title: title.trim() }), ...(completed !== undefined && { completed }) },
    { new: true, runValidators: true }
  );

  if (!todo) {
    const err = new Error('Todo not found');
    err.status = 404;
    throw err;
  }

  return todo;
};

export const deleteTodo = async (userId, todoId) => {
  validateObjectId(todoId);

  const todo = await Todo.findOneAndDelete({ _id: todoId, user: userId });

  if (!todo) {
    const err = new Error('Todo not found');
    err.status = 404;
    throw err;
  }

  return todo;
};
