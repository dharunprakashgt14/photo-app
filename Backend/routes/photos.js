const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Photo = require('../models/Photo');
const upload = require('../middleware/upload');

// Create photo (upload image)
router.post('/', auth, upload.single('image'), async (req, res) => {
  try {
    // when user uploads an image file, multer sets req.file
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : (req.body.imageUrl || '');
    if (!imageUrl) return res.status(400).json({ message: 'Image is required (file or imageUrl)' });

    const photo = new Photo({
      title: req.body.title || 'Untitled',
      imageUrl,
      user: req.user.id
    });
    await photo.save();
    res.json(photo);
  } catch (err) {
    console.error('Create photo error:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// Read all photos for logged-in user
router.get('/', auth, async (req, res) => {
  try {
    const photos = await Photo.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(photos);
  } catch (err) {
    console.error('Fetch photos error:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get single photo (optional)
router.get('/:id', auth, async (req, res) => {
  try {
    const photo = await Photo.findById(req.params.id);
    if (!photo) return res.status(404).json({ message: 'Photo not found' });
    if (photo.user.toString() !== req.user.id) return res.status(401).json({ message: 'Not authorized' });
    res.json(photo);
  } catch (err) {
    console.error('Get photo error:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update photo (edit title or replace image)
router.put('/:id', auth, upload.single('image'), async (req, res) => {
  try {
    const photo = await Photo.findById(req.params.id);
    if (!photo) return res.status(404).json({ message: 'Photo not found' });
    if (photo.user.toString() !== req.user.id) return res.status(401).json({ message: 'Not authorized' });

    if (req.body.title) photo.title = req.body.title;
    if (req.file) photo.imageUrl = `/uploads/${req.file.filename}`;
    await photo.save();
    res.json(photo);
  } catch (err) {
    console.error('Update photo error:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete photo
router.delete('/:id', auth, async (req, res) => {
  try {
    const photo = await Photo.findById(req.params.id);
    if (!photo) return res.status(404).json({ message: 'Photo not found' });
    if (photo.user.toString() !== req.user.id) return res.status(401).json({ message: 'Not authorized' });

    // remove() is deprecated in Mongoose 7+; use deleteOne instead
    await photo.deleteOne();
    res.json({ message: 'Photo removed' });
  } catch (err) {
    console.error('Delete photo error:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
