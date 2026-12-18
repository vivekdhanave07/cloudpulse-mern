const express = require('express');
const router = express.Router();
const Incident = require('../models/Incident');

// @route   GET /api/incidents
// @desc    Get all incidents (supports ?status= & ?severity= filters)
router.get('/', async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.status && req.query.status !== 'All') {
      filter.status = req.query.status;
    }
    if (req.query.severity && req.query.severity !== 'All') {
      filter.severity = req.query.severity;
    }

    const incidents = await Incident.find(filter).sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: incidents.length, data: incidents });
  } catch (error) {
    next(error);
  }
});

// @route   POST /api/incidents
// @desc    Create a new incident
router.post('/', async (req, res, next) => {
  try {
    const { serviceName, environment, severity, description } = req.body;
    const incident = await Incident.create({
      serviceName,
      environment,
      severity,
      description,
    });
    res.status(201).json({ success: true, data: incident });
  } catch (error) {
    next(error);
  }
});

// @route   PATCH /api/incidents/:id
// @desc    Update incident status or details
router.patch('/:id', async (req, res, next) => {
  try {
    const { status, severity, description } = req.body;
    const incident = await Incident.findByIdAndUpdate(
      req.params.id,
      { status, severity, description },
      { new: true, runValidators: true }
    );

    if (!incident) {
      return res.status(404).json({ success: false, error: 'Incident not found' });
    }

    res.status(200).json({ success: true, data: incident });
  } catch (error) {
    next(error);
  }
});

// @route   DELETE /api/incidents/:id
// @desc    Delete an incident
router.delete('/:id', async (req, res, next) => {
  try {
    const incident = await Incident.findByIdAndDelete(req.params.id);
    if (!incident) {
      return res.status(404).json({ success: false, error: 'Incident not found' });
    }
    res.status(200).json({ success: true, data: {} });
  } catch (error) {
    next(error);
  }
});

module.exports = router;