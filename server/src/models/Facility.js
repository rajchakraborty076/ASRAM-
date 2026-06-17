const mongoose = require('mongoose');

const FacilitySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please add a facility name'],
      trim: true,
      unique: true,
    },
    type: {
      type: String,
      required: [true, 'Please add a facility type (e.g. Gym, Library, Sports Complex, Lab, Canteen)'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Please add a description'],
    },
    location: {
      type: String,
      required: [true, 'Please specify the location'],
      trim: true,
    },
    openingHours: {
      type: String,
      required: [true, 'Please specify opening hours'],
      trim: true,
    },
    contactPerson: {
      type: String,
      required: [true, 'Please add a contact person name'],
      trim: true,
    },
    guidelines: {
      type: [String],
      default: [],
    },
    image: {
      type: String,
      default: '',
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Facility', FacilitySchema);
