const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/cipherstudio';

mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB connection error:', err));

// Project schema
const projectSchema = new mongoose.Schema({
  projectId: {
    type: String,
    required: true,
    unique: true,
  },
  userId: {
    type: String,
    default: 'anonymous',
  },
  files: {
    type: Map,
    of: {
      code: String,
      hidden: Boolean,
      active: Boolean,
    },
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Project = mongoose.model('Project', projectSchema);

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'CipherStudio API is running' });
});

// Get project by ID
app.get('/api/projects/:projectId', async (req, res) => {
  try {
    const project = await Project.findOne({ projectId: req.params.projectId });
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }
    res.json(project);
  } catch (error) {
    console.error('Error fetching project:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Save or update project
app.post('/api/projects', async (req, res) => {
  try {
    const { projectId, files, userId } = req.body;

    const project = await Project.findOne({ projectId });

    if (project) {
      // Update existing project
      project.files = files;
      project.updatedAt = new Date();
      await project.save();
      res.json({ message: 'Project updated successfully', project });
    } else {
      // Create new project
      const newProject = new Project({
        projectId,
        files,
        userId: userId || 'anonymous',
      });
      await newProject.save();
      res.json({ message: 'Project created successfully', project: newProject });
    }
  } catch (error) {
    console.error('Error saving project:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get all projects for a user
app.get('/api/projects/user/:userId', async (req, res) => {
  try {
    const projects = await Project.find({ userId: req.params.userId })
      .sort({ updatedAt: -1 })
      .select('projectId updatedAt createdAt');
    res.json(projects);
  } catch (error) {
    console.error('Error fetching user projects:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete project
app.delete('/api/projects/:projectId', async (req, res) => {
  try {
    const project = await Project.findOneAndDelete({ projectId: req.params.projectId });
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }
    res.json({ message: 'Project deleted successfully' });
  } catch (error) {
    console.error('Error deleting project:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

