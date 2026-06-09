const express = require('express');
const router = express.Router();
const Project = require('../models/Project');

// GET All Projects
router.get('/', async (req, res) => {
  try {
    const { category } = req.query;
    let filter = {};
    if (category && category !== 'All') {
      filter.category = category;
    }
    const projects = await Project.find(filter).sort({ order: 1, createdAt: -1 });
    res.status(200).json({
      status: 'success',
      count: projects.length,
      data: projects
    });
  } catch (err) {
    res.status(500).json({
      status: 'error',
      message: err.message
    });
  }
});

// GET Featured Projects
router.get('/featured', async (req, res) => {
  try {
    const projects = await Project.find({ featured: true }).sort({ order: 1 });
    res.status(200).json({
      status: 'success',
      data: projects
    });
  } catch (err) {
    res.status(500).json({
      status: 'error',
      message: err.message
    });
  }
});

module.exports = router;