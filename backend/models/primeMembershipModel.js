import mongoose from 'mongoose';

const primeMembershipSchema = mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
      unique: true,
    },
    status: {
      type: String,
      required: true,
      enum: ['pending', 'active', 'rejected', 'suspended'],
      default: 'pending',
    },
    requestMessage: {
      type: String,
      trim: true,
      maxlength: 500,
      default: '',
    },
    requestedAt: {
      type: Date,
      default: Date.now,
    },
    approvedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

const PrimeMembership = mongoose.model(
  'PrimeMembership',
  primeMembershipSchema
);

export default PrimeMembership;
