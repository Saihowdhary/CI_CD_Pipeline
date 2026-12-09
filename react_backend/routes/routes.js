import express from 'express';
import {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} from '../controllers/controller.js';

const router = express.Router();

router.get('/users', getAllUsers);        // all users
router.get('/users/:id', getUserById);    // one user by MongoDB _id
router.post('/users', createUser);        // create a user
router.put('/users/:id', updateUser);     // update a user
router.delete('/users/:id', deleteUser);  // delete a user

export default router;
