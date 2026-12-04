import express from 'express';
import {
  authUser,
  registerUser,
  logoutUser,
  getFavorites,
  addFavorite,
  removeFavorite,
  getUserProfile,
  updateUserProfile,
  getUsers,
  deleteUser,
  getUserById,
  updateUser,
} from '../controllers/userController.js';
import { protect, admin } from '../middleware/authMiddleware.js';
import checkObjectId from '../middleware/checkObjectId.js';

const router = express.Router();

router.route('/').post(registerUser).get(protect, admin, getUsers);
router.post('/auth', authUser);
router.post('/logout', logoutUser);
router.get('/favorites', protect, getFavorites);
router
  .route('/favorites/:id')
  .post(protect, checkObjectId, addFavorite)
  .delete(protect, checkObjectId, removeFavorite);
router
  .route('/profile')
  .get(protect, getUserProfile)
  .put(protect, updateUserProfile);
router
  .route('/:id')
  .delete(protect, admin, deleteUser)
  .get(protect, admin, getUserById)
  .put(protect, admin, updateUser);

export default router;
