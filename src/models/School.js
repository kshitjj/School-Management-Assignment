const mongoose = require('mongoose');

const schoolSchema = new mongoose.Schema(
  {
    name:      { type: String, required: true, trim: true, maxlength: 255 },
    address:   { type: String, required: true, trim: true, maxlength: 500 },
    latitude:  { type: Number, required: true, min: -90,  max: 90  },
    longitude: { type: Number, required: true, min: -180, max: 180 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('School', schoolSchema);

