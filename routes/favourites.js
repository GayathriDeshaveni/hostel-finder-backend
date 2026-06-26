const router = require('express').Router();
const User = require('../models/User');
const auth = require('../middleware/auth');

// Get favourites
router.get('/', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate('favourites');
    res.json(user.favourites);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Add favourite
router.post('/:hostelId', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user.favourites.includes(req.params.hostelId)) {
      user.favourites.push(req.params.hostelId);
      await user.save();
    }
    res.json({ msg: 'Added to favourites' });
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Remove favourite
router.delete('/:hostelId', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    user.favourites = user.favourites.filter(id => id.toString() !== req.params.hostelId);
    await user.save();
    res.json({ msg: 'Removed from favourites' });
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;