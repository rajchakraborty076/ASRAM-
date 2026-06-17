const express = require('express');
const {
  getFacilities,
  getFacility,
  createFacility,
  updateFacility,
  deleteFacility,
} = require('../controllers/facilityController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.route('/')
  .get(getFacilities)
  .post(authorize('admin'), createFacility);

router.route('/:id')
  .get(getFacility)
  .put(authorize('admin'), updateFacility)
  .delete(authorize('admin'), deleteFacility);

module.exports = router;
