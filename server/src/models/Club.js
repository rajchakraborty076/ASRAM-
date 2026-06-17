const mongoose = require('mongoose');

const ClubSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please add a club name'],
      trim: true,
      unique: true,
    },
    category: {
      type: String,
      required: [true, 'Please add a category (e.g. Cultural, Technical, Sports, NSS, Drama)'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Please add a description'],
    },
    coordinatorName: {
      type: String,
      required: [true, 'Please add a coordinator name'],
      trim: true,
    },
    coordinatorEmail: {
      type: String,
      required: [true, 'Please add a coordinator email'],
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        'Please add a valid email',
      ],
      lowercase: true,
      trim: true,
    },
    meetingSchedule: {
      type: String,
      required: [true, 'Please specify the meeting schedule (e.g., Every Wed 4 PM)'],
      trim: true,
    },
    image: {
      type: String,
      default: '',
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Club', ClubSchema);
