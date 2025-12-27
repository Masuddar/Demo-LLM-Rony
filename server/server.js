const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const app = express();

app.use(cors());
app.use(express.json());

const SECRET_KEY = "rajatul_academy_secret";

// Mock Database
const users = [];

// Middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (token == null) return res.sendStatus(401);

  jwt.verify(token, SECRET_KEY, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};

// Routes
app.post('/api/auth/signup', (req, res) => {
  const { name, email, password } = req.body;
  // Check if exists
  if (users.find(u => u.email === email)) {
    return res.status(400).json({ message: "User already exists" });
  }
  
  const user = { id: Date.now(), name, email, password, enrolledCourses: [] };
  users.push(user);
  
  const token = jwt.sign({ id: user.id, email: user.email }, SECRET_KEY);
  res.json({ token, user: { id: user.id, name, email, enrolledCourses: [] } });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);
  
  if (!user) {
    return res.status(400).json({ message: "Invalid credentials" });
  }

  const token = jwt.sign({ id: user.id, email: user.email }, SECRET_KEY);
  res.json({ token, user: { id: user.id, name: user.name, email, enrolledCourses: user.enrolledCourses } });
});

app.post('/api/enroll', authenticateToken, (req, res) => {
  const { courseId } = req.body;
  const user = users.find(u => u.id === req.user.id);
  if (user) {
    if (!user.enrolledCourses.includes(courseId)) {
      user.enrolledCourses.push(courseId);
    }
    res.json({ success: true, enrolledCourses: user.enrolledCourses });
  } else {
    res.status(404).json({ message: "User not found" });
  }
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});