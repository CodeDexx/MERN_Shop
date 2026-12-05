
import asyncHandler from '../middleware/asyncHandler.js';
import PrimeMembership from '../models/primeMembershipModel.js';
import User from '../models/userModel.js';

// @desc    Request Prime membership
// @route   POST /api/prime
// @access  Private
const createPrimeMembership = asyncHandler(async (req, res) => {
  const existingMembership = await PrimeMembership.findOne({
    user: req.user._id,
  });

  if (existingMembership) {
    res.status(400);
    throw new Error('You already have a Prime membership record');
  }

  const membership = await PrimeMembership.create({
    user: req.user._id,
    requestMessage: req.body.requestMessage || '',
  });

  res.status(201).json(membership);
});

// @desc    Get current customer's Prime membership
// @route   GET /api/prime/me
// @access  Private
const getMyPrimeMembership = asyncHandler(async (req, res) => {
  const membership = await PrimeMembership.findOne({
    user: req.user._id,
  }).populate('user', 'name email');

  if (!membership) {
    res.status(404);
    throw new Error('Prime membership not found');
  }

  res.json(membership);
});

// @desc    Update customer's pending Prime request
// @route   PUT /api/prime/me
// @access  Private
const updateMyPrimeMembership = asyncHandler(async (req, res) => {
  const membership = await PrimeMembership.findOne({
    user: req.user._id,
  });

  if (!membership) {
    res.status(404);
    throw new Error('Prime membership not found');
  }

  if (membership.status !== 'pending') {
    res.status(400);
    throw new Error('Only pending requests can be updated');
  }

  if (typeof req.body.requestMessage !== 'string') {
    res.status(400);
    throw new Error('A valid request message is required');
  }

  membership.requestMessage = req.body.requestMessage.trim();

  const updatedMembership = await membership.save();

  res.json(updatedMembership);
});

// @desc    Withdraw customer's Prime request
// @route   DELETE /api/prime/me
// @access  Private
const deleteMyPrimeMembership = asyncHandler(async (req, res) => {
  const membership = await PrimeMembership.findOne({
    user: req.user._id,
  });

  if (!membership) {
    res.status(404);
    throw new Error('Prime membership not found');
  }

  if (membership.status !== 'pending') {
    res.status(400);
    throw new Error('Only pending requests can be withdrawn');
  }

  await PrimeMembership.deleteOne({ _id: membership._id });

  res.json({ message: 'Prime membership request withdrawn' });
});

// @desc    Get all Prime memberships
// @route   GET /api/prime
// @access  Private/Admin
const getAllPrimeMemberships = asyncHandler(async (req, res) => {
  const memberships = await PrimeMembership.find({})
    .populate('user', 'name email')
    .sort({ createdAt: -1 });

  res.json(memberships);
});

// @desc    Create a Prime membership for a customer
// @route   POST /api/prime/admin
// @access  Private/Admin
const adminCreatePrimeMembership = asyncHandler(async (req, res) => {
  const { userId, status } = req.body;

  const user = await User.findById(userId);

  if (!user || user.isAdmin) {
    res.status(404);
    throw new Error('Customer not found');
  }

  const existingMembership = await PrimeMembership.findOne({
    user: userId,
  });

  if (existingMembership) {
    res.status(400);
    throw new Error('This customer already has a Prime membership record');
  }

  const allowedStatuses = ['pending', 'active', 'rejected', 'suspended'];
  const membershipStatus = status || 'active';

  if (!allowedStatuses.includes(membershipStatus)) {
    res.status(400);
    throw new Error('Invalid membership status');
  }

  const membership = await PrimeMembership.create({
    user: userId,
    status: membershipStatus,
    approvedAt: membershipStatus === 'active' ? new Date() : null,
  });

  res.status(201).json(membership);
});

// @desc    Update membership status
// @route   PUT /api/prime/:id
// @access  Private/Admin
const updatePrimeMembership = asyncHandler(async (req, res) => {
  const membership = await PrimeMembership.findById(req.params.id);

  if (!membership) {
    res.status(404);
    throw new Error('Prime membership not found');
  }

  const allowedStatuses = ['pending', 'active', 'rejected', 'suspended'];

  if (!allowedStatuses.includes(req.body.status)) {
    res.status(400);
    throw new Error('Invalid membership status');
  }

  membership.status = req.body.status;

  if (req.body.status === 'active') {
    membership.approvedAt = membership.approvedAt || new Date();
  } else {
    membership.approvedAt = null;
  }

  const updatedMembership = await membership.save();

  res.json(updatedMembership);
});

// @desc    Delete a Prime membership
// @route   DELETE /api/prime/:id
// @access  Private/Admin
const deletePrimeMembership = asyncHandler(async (req, res) => {
  const membership = await PrimeMembership.findById(req.params.id);

  if (!membership) {
    res.status(404);
    throw new Error('Prime membership not found');
  }

  await PrimeMembership.deleteOne({ _id: membership._id });

  res.json({ message: 'Prime membership removed' });
});

export {
  createPrimeMembership,
  getMyPrimeMembership,
  updateMyPrimeMembership,
  deleteMyPrimeMembership,
  getAllPrimeMemberships,
  adminCreatePrimeMembership,
  updatePrimeMembership,
  deletePrimeMembership,
};
