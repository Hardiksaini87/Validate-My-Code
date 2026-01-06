import Snippet from '../models/snippet.js';

export const createSnippet = async (req, res) => {
  const snippet = new Snippet({ ...req.body, userId: req.user.id });
  const saved = await snippet.save();
  res.status(201).json(saved);
};

import mongoose from 'mongoose';

export const getSnippet = async (req, res) => {
  const { id } = req.params;

  // ✅ Step 2: validate MongoDB ObjectId
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: 'Invalid pen ID' });
  }

  try {
    const snippet = await Snippet.findById(id);
    if (!snippet) return res.status(404).json({ error: 'Not found' });
    res.json(snippet);
  } catch (err) {
    console.error('Error fetching snippet:', err);
    res.status(500).json({ error: 'Server error' });
  }
};


export const getUserSnippets = async (req, res) => {
  const snippets = await Snippet.find({ userId: req.user.id }).sort({ createdAt: -1 });
  res.json(snippets);
};

export const deleteSnippet = async (req, res) => {
  const snippet = await Snippet.findOne({ _id: req.params.id, userId: req.user.id });
  if (!snippet) return res.status(404).json({ error: 'Not found or unauthorized' });
  await snippet.deleteOne();
  res.json({ message: 'Deleted' });
};
