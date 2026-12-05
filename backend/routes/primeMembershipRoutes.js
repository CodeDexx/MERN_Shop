
import express from 'express';

import {
  createPrimeMembership,
  getMyPrimeMembership,
  updateMyPrimeMembership,
  deleteMyPrimeMembership,
  getAllPrimeMemberships,
  adminCreatePrimeMembership,
  updatePrimeMembership,
  deletePrimeMembership,
} from '../controllers/primeMembershipController.js';

import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

// Customer routes
router.route('/')
  .post(protect, createPrimeMembership)
  .get(protect, admin, getAllPrimeMemberships);

router.route('/me')
  .get(protect, getMyPrimeMembership)
  .put(protect, updateMyPrimeMembership)
  .delete(protect, deleteMyPrimeMembership);

// Admin routes
router.post('/admin', protect, admin, adminCreatePrimeMembership);

router.route('/:id')
  .put(protect, admin, updatePrimeMembership)
  .delete(protect, admin, deletePrimeMembership);

export default router;
