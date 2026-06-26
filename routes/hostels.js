const router = require('express').Router();
const Hostel = require('../models/Hostel');
const auth = require('../middleware/auth');

// Search & Filter hostels (public)
router.get('/', async (req, res) => {
  try {
    const { city, college, gender, minPrice, maxPrice, wifi, food, ac, laundry } = req.query;
    let query = {};
if (city && college) {
  query.$or = [
    { city: new RegExp(city, 'i') },
    { nearbyCollege: new RegExp(college, 'i') }
  ];
} else {
  if (city) query.city = new RegExp(city, 'i');
  if (college) query.nearbyCollege = new RegExp(college, 'i');
}
    if (gender) query.gender = gender;
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }
    if (wifi === 'true') query['amenities.wifi'] = true;
    if (food === 'true') query['amenities.food'] = true;
    if (ac === 'true') query['amenities.ac'] = true;
    if (laundry === 'true') query['amenities.laundry'] = true;

    const hostels = await Hostel.find(query);
    res.json(hostels);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Get single hostel (public)
router.get('/:id', async (req, res) => {
  try {
    const hostel = await Hostel.findById(req.params.id);
    if (!hostel) return res.status(404).json({ msg: 'Hostel not found' });
    res.json(hostel);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Admin: Add hostel
router.post('/', auth, async (req, res) => {
  try {
    if (req.user.role !== 'admin') return res.status(403).json({ msg: 'Admins only' });
    const hostel = new Hostel(req.body);
    await hostel.save();
    res.status(201).json(hostel);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Admin: Edit hostel
router.put('/:id', auth, async (req, res) => {
  try {
    if (req.user.role !== 'admin') return res.status(403).json({ msg: 'Admins only' });
    const hostel = await Hostel.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(hostel);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Admin: Delete hostel
router.delete('/:id', auth, async (req, res) => {
  try {
    if (req.user.role !== 'admin') return res.status(403).json({ msg: 'Admins only' });
    await Hostel.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Hostel deleted' });
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;