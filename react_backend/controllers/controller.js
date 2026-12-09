import User from '../models/User.js';

// GET /users — list all users
export async function getAllUsers(req, res) {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch users' });
  }
}

// GET /users/:id — get one user
export async function getUserById(req, res) {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found and not created' });
    }
    res.status(200).json(user);
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ error: 'Invalid user id' });
    }
    res.status(500).json({ error: 'Failed to fetch user' });
  }
}

// POST /users — create a user
export async function createUser(req, res) {
  try {
    const { name, age } = req.body;

    if (!name || age === undefined) {
      return res.status(400).json({ error: 'name and age are required' });
    }

    const user = await User.create({ name, age });
    res.status(201).json(user);
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ error: error.message });
    }
    res.status(500).json({ error: 'Failed to create user' });
  }
}

// PUT /users/:id — update a user
export async function updateUser(req, res) {
  try {
    const { name, age } = req.body;
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { name, age },
      { new: true, runValidators: true }
    );
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.status(200).json(user);
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ error: 'Invalid user id' });
    }
    if (error.name === 'ValidationError') {
      return res.status(400).json({ error: error.message });
    }
    res.status(500).json({ error: 'Failed to update user' });
  }
}

// DELETE /users/:id — delete a user
export async function deleteUser(req, res) {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.status(200).json({ message: 'User deleted', user });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ error: 'Invalid user id' });
    }
    res.status(500).json({ error: 'Failed to delete user' });
  }
}
