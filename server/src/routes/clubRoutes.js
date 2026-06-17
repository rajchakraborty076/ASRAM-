const express = require('express');
const {
  getClubs,
  getClub,
  createClub,
  updateClub,
  deleteClub,
} = require('../controllers/clubController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// Allow public/student viewing, but write access restricted to admin/faculty
router.route('/')
  .get(getClubs)
  .post(protect, authorize('admin', 'faculty'), createClub);

router.route('/:id')
  .get(getClub)
  .put(protect, authorize('admin', 'faculty'), updateClub)
  .delete(protect, authorize('admin', 'faculty'), deleteClub);

module.exports = router;
