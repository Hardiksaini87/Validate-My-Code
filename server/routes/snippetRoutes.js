import express from 'express';
import {
  createSnippet,
  getSnippet,
  getUserSnippets,
  deleteSnippet
} from '../controllers/snippetController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', authMiddleware, createSnippet);
router.get('/user', authMiddleware, getUserSnippets);
router.get('/:id', getSnippet);
router.delete('/:id', authMiddleware, deleteSnippet);


export default router;
