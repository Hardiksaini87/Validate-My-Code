import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import authMiddleware from '../middleware/authMiddleware.js';


const router = express.Router();

router.post('/signup', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ error: 'Email already registered' });

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({ name, email, password: hashedPassword });
    await user.save();

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'hardik', {
      expiresIn: '7d',
    });

    res.json({ token });
  } catch (err) {
    console.error('Signup error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ error: 'Invalid credentials' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ error: 'Invalid credentials' });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'hardik', {
      expiresIn: '7d',
    });

    res.json({ token });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/me', authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('name email');
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (err) {
    console.error('Fetch user error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/following-pens', authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate('following');
    const followedUserIds = user.following.map(u => u._id);

    const pens = await Snippet.find({ user: { $in: followedUserIds } }).sort({ createdAt: -1 }).populate('user', 'name');
    res.json(pens);
  } catch (err) {
    console.error('Error fetching following pens', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// routes/auth.js
router.get('/trending', async (req, res) => {
  try {
    const pens = await Snippet.find()
      .sort({ likes: -1, createdAt: -1 }) // most liked and recent first
      .limit(20)
      .populate('userId', 'name'); // get name of user

    res.json(pens);
  } catch (err) {
    console.error('Trending pens error', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET a single snippet by ID
router.get("/:id", async (req, res) => {
  try {
    const snippet = await Snippet.findById(req.params.id);
    if (!snippet) {
      return res.status(404).json({ message: "Snippet not found" });
    }
    res.json(snippet);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
});


export default router;
