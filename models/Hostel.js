const mongoose = require('mongoose');

const HostelSchema = new mongoose.Schema({
  name: { type: String, required: true },
  city: { type: String, required: true },
  nearbyCollege: { type: String },
  address: { type: String, required: true },
  price: { type: Number, required: true },
  gender: { type: String, enum: ['boys', 'girls', 'mixed'], required: true },
  amenities: {
    wifi: { type: Boolean, default: false },
    food: { type: Boolean, default: false },
    ac: { type: Boolean, default: false },
    laundry: { type: Boolean, default: false }
  },
  contactNumber: { type: String, required: true },
  images: [{ type: String }],
  rating: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Hostel', HostelSchema);