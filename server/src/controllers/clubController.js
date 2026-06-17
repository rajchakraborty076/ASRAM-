const Club = require('../models/Club');

// @desc    Get all clubs
// @route   GET /api/clubs
// @access  Public
exports.getClubs = async (req, res, next) => {
  try {
    const { category, isActive, search } = req.query;
    const query = {};

    if (category) query.category = category;
    if (isActive !== undefined) query.isActive = isActive === 'true';
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { coordinatorName: { $regex: search, $options: 'i' } },
      ];
    }

    const clubs = await Club.find(query).sort({ name: 1 });

    res.status(200).json({
      success: true,
      count: clubs.length,
      data: clubs,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single club
// @route   GET /api/clubs/:id
// @access  Public
exports.getClub = async (req, res, next) => {
  try {
    const club = await Club.findById(req.params.id);

    if (!club) {
      return res.status(404).json({
        success: false,
        message: `Club not found with id of ${req.params.id}`,
      });
    }

    res.status(200).json({
      success: true,
      data: club,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new club
// @route   POST /api/clubs
// @access  Private/Admin/Faculty
exports.createClub = async (req, res, next) => {
  try {
    // Add user to body
    req.body.createdBy = req.user.id;

    // Check if club name already exists
    const clubExists = await Club.findOne({ name: req.body.name });
    if (clubExists) {
      return res.status(400).json({
        success: false,
        message: 'Club name already exists',
      });
    }

    const club = await Club.create(req.body);

    res.status(201).json({
      success: true,
      data: club,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update club
// @route   PUT /api/clubs/:id
// @access  Private/Admin/Faculty
exports.updateClub = async (req, res, next) => {
  try {
    let club = await Club.findById(req.params.id);

    if (!club) {
      return res.status(404).json({
        success: false,
        message: `Club not found with id of ${req.params.id}`,
      });
    }

    // Update club
    club = await Club.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      data: club,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete club
// @route   DELETE /api/clubs/:id
// @access  Private/Admin/Faculty
exports.deleteClub = async (req, res, next) => {
  try {
    const club = await Club.findById(req.params.id);

    if (!club) {
      return res.status(404).json({
        success: false,
        message: `Club not found with id of ${req.params.id}`,
      });
    }

    await Club.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      data: {},
    });
  } catch (error) {
    next(error);
  }
};
