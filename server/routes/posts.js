import express from 'express';
import mongoose from 'mongoose';
import Post from '../models/Post.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

function isValidImageUrl(image, userId) {
  if (image === '') return true;

  if (typeof image !== 'string') return false;

  const baseUrl = process.env.SUPABASE_URL.trim().replace(/\/+$/, '');

  const prefix = `${baseUrl}/storage/v1/object/public/blog-images/${userId}/`;

  console.log('Received image URL:', JSON.stringify(image));
  console.log('Expected prefix:', JSON.stringify(prefix));
  console.log('Prefix matches:', image.startsWith(prefix));

  if (!image.startsWith(prefix)) return false;

  const fileName = image.slice(prefix.length);

  console.log('Received filename:', JSON.stringify(fileName));

  return /^[a-f0-9-]{36}\.(jpg|png|webp)$/.test(fileName);
}

// CREATE a post
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { title, content, image = '' } = req.body;

    if (!isValidImageUrl(image, req.userId)) {
      return res.status(400).json({
        message: 'Invalid image URL',
      });
    }

    if (
      typeof title !== 'string' ||
      typeof content !== 'string' ||
      !title.trim() ||
      !content.trim()
    ) {
      return res.status(400).json({
        message: 'Title and content are required',
      });
    }

    const post = await Post.create({
      title,
      content,
      image,
      author: req.userId,
    });

    res.status(201).json({
      message: 'Post created successfully',
      post,
    });
  } catch (error) {
    res.status(500).json({
      message: 'Server error',
    });
  }
});

// READ all posts
router.get('/', async (req, res) => {
  try {
    const posts = await Post.find()
      .populate('author', 'name')
      .sort({ createdAt: -1 });

    res.json(posts);
  } catch (error) {
    res.status(500).json({
      message: 'Server error',
    });
  }
});

// READ a single post
router.get('/:id', async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: 'Invalid post ID',
      });
    }

    const post = await Post.findById(req.params.id).populate('author', 'name');

    if (!post) {
      return res.status(404).json({
        message: 'Post not found',
      });
    }

    res.json(post);
  } catch (error) {
    res.status(500).json({
      message: 'Server error',
    });
  }
});

// UPDATE a post
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: 'Invalid post ID',
      });
    }

    const { title, content } = req.body;

    if (
      typeof title !== 'string' ||
      typeof content !== 'string' ||
      !title.trim() ||
      !content.trim()
    ) {
      return res.status(400).json({
        message: 'Title and content are required',
      });
    }

    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        message: 'Post not found',
      });
    }

    if (post.author.toString() !== req.userId) {
      return res.status(403).json({
        message: 'You can only edit your own posts',
      });
    }

    post.title = title;
    post.content = content;

    await post.save();

    res.json({
      message: 'Post updated successfully',
      post,
    });
  } catch (error) {
    res.status(500).json({
      message: 'Server error',
    });
  }
});

// DELETE a post
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: 'Invalid post ID',
      });
    }

    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        message: 'Post not found',
      });
    }

    if (post.author.toString() !== req.userId) {
      return res.status(403).json({
        message: 'You can only delete your own posts',
      });
    }

    await post.deleteOne();

    res.json({
      message: 'Post deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      message: 'Server error',
    });
  }
});

export default router;
