// backend/routes/dev.js
import express from 'express';
import Snippet from '../models/snippet.js';
import User from '../models/User.js';

const router = express.Router();

router.post('/seed-pens', async (req, res) => {
  try {
    const user = await User.findOne(); // Get any user
    if (!user) return res.status(404).json({ message: 'No user found' });

    const dummyPens = [
      {
        title: 'Responsive Navbar',
        html: '<nav>...</nav>',
        css: 'nav { display: flex; }',
        js: 'console.log("navbar");',
        userId: user._id,
        likes: 5,
      },
      {
        title: 'Dark Mode Toggle',
        html: '<button id="toggle">Toggle</button>',
        css: 'body.dark { background: black; }',
        js: 'document.getElementById("toggle").onclick = () => document.body.classList.toggle("dark");',
        userId: user._id,
        likes: 10,
      },
    ];

    await Snippet.insertMany(dummyPens);
    res.status(201).json({ message: 'Dummy pens created' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to seed pens' });
  }
});

export default router;
