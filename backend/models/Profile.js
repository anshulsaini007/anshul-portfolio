const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema({
  name: {
    type: String,
    default: 'Anshul Saini'
  },
  title: {
    type: String,
    default: 'Full Stack Developer & ML Enthusiast'
  },
  bio: {
    type: String,
    default: 'Detail-oriented Computer Science student with strong foundations in Python, C++, SQL, and Data Structures, skilled in AI/ML concepts and data-driven problem solving.'
  },
  email: {
    type: String,
    default: 'chintu21saini@gmail.com'
  },
  phone: {
    type: String,
    default: '+91-7500721729'
  },
  location: {
    type: String,
    default: 'Roorkee, Uttarakhand'
  },
  github: {
    type: String,
    default: 'https://github.com/anshulsaini007'
  },
  linkedin: {
    type: String,
    default: 'https://linkedin.com/in/anshul-saini-4078b4320'
  },
  resumeLink: {
    type: String,
    default: ''
  }
}, { timestamps: true });

module.exports = mongoose.model('Profile', profileSchema);