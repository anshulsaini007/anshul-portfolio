const mongoose = require('mongoose');
require('dotenv').config();

const Profile = require('../models/Profile');
const Project = require('../models/Project');
const Skill = require('../models/Skill');

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await Profile.deleteMany();
    await Project.deleteMany();
    await Skill.deleteMany();
    console.log('🗑️ Cleared old data');

    // ===== PROFILE =====
    await Profile.create({
      name: 'Anshul Saini',
      title: 'Full Stack Developer & ML Enthusiast',
      bio: 'Detail-oriented Computer Science student with strong foundations in Python, C++, SQL, and Data Structures. Skilled in AI/ML concepts and data-driven problem solving. Passionate about building intelligent solutions using machine learning, data analysis, and automation.',
      email: 'chintu21saini@gmail.com',
      phone: '+91-7500721729',
      location: 'Roorkee, Uttarakhand',
      github: 'https://github.com/anshulsaini007',
      linkedin: 'https://linkedin.com/in/anshul-saini-4078b4320',
    });
    console.log('✅ Profile seeded');

    // ===== PROJECTS =====
    await Project.insertMany([
      {
        title: 'Mushroom Toxicity Classifier',
        description: 'An AI/ML model that classifies mushrooms as toxic or non-toxic using machine learning algorithms with high accuracy.',
        technologies: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib'],
        category: 'ML/AI',
        featured: true,
        order: 1
      },
      {
        title: 'House Price Prediction Model',
        description: 'Regression-based machine learning model to predict house prices using feature engineering and data analysis.',
        technologies: ['Python', 'Scikit-learn', 'Pandas', 'Regression'],
        category: 'ML/AI',
        featured: true,
        order: 2
      },
      {
        title: 'HR Analytics Dashboard',
        description: 'Interactive Power BI dashboard analyzing employee attrition and performance metrics for HR decision making.',
        technologies: ['Power BI', 'Excel', 'Data Analysis'],
        category: 'Data',
        featured: true,
        order: 3
      },
      {
        title: 'Real-Time Weather Dashboard',
        description: 'Live API-based weather visualization dashboard built with Power BI showing real-time weather insights.',
        technologies: ['Power BI', 'REST API', 'Data Visualization'],
        category: 'Data',
        featured: false,
        order: 4
      },
      {
        title: 'Personal Portfolio Website',
        description: 'Full-stack portfolio website with Node.js backend, MongoDB database, REST APIs and stunning animations.',
        technologies: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'MongoDB', 'Express.js'],
        category: 'Web',
        featured: true,
        order: 5
      }
    ]);
    console.log('✅ Projects seeded');

    // ===== SKILLS =====
    await Skill.insertMany([
      // Languages
      { name: 'Python', category: 'Languages', proficiency: 85, order: 1 },
      { name: 'C++', category: 'Languages', proficiency: 80, order: 2 },
      { name: 'SQL', category: 'Languages', proficiency: 80, order: 3 },
      { name: 'JavaScript', category: 'Languages', proficiency: 70, order: 4 },

      // Frontend
      { name: 'HTML', category: 'Frontend', proficiency: 85, order: 1 },
      { name: 'CSS', category: 'Frontend', proficiency: 80, order: 2 },

      // Backend
      { name: 'Node.js', category: 'Backend', proficiency: 70, order: 1 },
      { name: 'Express.js', category: 'Backend', proficiency: 70, order: 2 },

      // Database
      { name: 'MongoDB', category: 'Database', proficiency: 70, order: 1 },
      { name: 'MySQL', category: 'Database', proficiency: 75, order: 2 },

      // ML/AI
      { name: 'Machine Learning', category: 'ML/AI', proficiency: 80, order: 1 },
      { name: 'Deep Learning', category: 'ML/AI', proficiency: 65, order: 2 },
      { name: 'NumPy', category: 'ML/AI', proficiency: 80, order: 3 },
      { name: 'Pandas', category: 'ML/AI', proficiency: 82, order: 4 },
      { name: 'Scikit-learn', category: 'ML/AI', proficiency: 78, order: 5 },

      // Tools
      { name: 'Git & GitHub', category: 'Tools', proficiency: 80, order: 1 },
      { name: 'Power BI', category: 'Tools', proficiency: 82, order: 2 },
      { name: 'MS Excel', category: 'Tools', proficiency: 85, order: 3 },
      { name: 'VS Code', category: 'Tools', proficiency: 90, order: 4 },
      { name: 'Jupyter Notebook', category: 'Tools', proficiency: 85, order: 5 },
    ]);
    console.log('✅ Skills seeded');

    console.log('🎉 ALL DATA SEEDED SUCCESSFULLY!');
    process.exit(0);

  } catch (err) {
    console.error('❌ Seed Error:', err.message);
    process.exit(1);
  }
};

seedData();