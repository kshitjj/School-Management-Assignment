const express = require('express');
const router = express.Router();
const School = require('../models/School');
const { addSchoolRules, listSchoolsRules, validate } = require('../middleware/validator');

// Haversine distance in km
function haversineKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

router.post('/addSchool', addSchoolRules, validate, async (req, res) => {
  try {
    const { name, address, latitude, longitude } = req.body;
    const school = await School.create({ name, address, latitude, longitude });
    return res.status(201).json({
      success: true,
      message: 'School added successfully',
      data: school,
    });
  } catch (err) {
    console.error('[addSchool]', err);
    return res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

// GET /listSchools?latitude=&longitude=
router.get('/listSchools', listSchoolsRules, validate, async (req, res) => {
  try {
    const userLat = parseFloat(req.query.latitude);
    const userLon = parseFloat(req.query.longitude);

    const schools = await School.find().lean();

    const sorted = schools
      .map((s) => ({
        ...s,
        distance_km: parseFloat(haversineKm(userLat, userLon, s.latitude, s.longitude).toFixed(2)),
      }))
      .sort((a, b) => a.distance_km - b.distance_km);

    return res.json({
      success: true,
      count: sorted.length,
      user_location: { latitude: userLat, longitude: userLon },
      data: sorted,
    });
  } catch (err) {
    console.error('[listSchools]', err);
    return res.status(500).json({ success: false, message: 'Internal server error' });
  }
});



module.exports = router;

