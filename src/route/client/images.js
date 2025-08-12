const express = require('express');
const path = require('path');
const fs = require('fs');
const router = express.Router();

// Serve product images from local gallery
router.get('/gallery/:filename', (req, res) => {
  try {
    const filename = req.params.filename;
    const imagePath = path.resolve(__dirname, '../../public/asset/gallery', filename);
    
    if (fs.existsSync(imagePath)) {
      res.sendFile(imagePath);
    } else {
      // Serve fallback image if product image not found
      const fallbackPath = path.resolve(__dirname, '../../public/asset/loading.jpeg');
      if (fs.existsSync(fallbackPath)) {
        res.sendFile(fallbackPath);
      } else {
        res.status(404).json({ error: 'Image not found' });
      }
    }
  } catch (error) {
    res.status(500).json({ error: 'Error serving image' });
  }
});

// List available images (for admin)
router.get('/gallery', (req, res) => {
  try {
    const galleryPath = path.resolve(__dirname, '../../public/asset/gallery');
    
    if (fs.existsSync(galleryPath)) {
      const images = fs.readdirSync(galleryPath)
        .filter(file => /\.(jpg|jpeg|png|gif|webp)$/i.test(file))
        .map(file => ({
          filename: file,
          url: `/api/image/gallery/${file}`,
          size: fs.statSync(path.join(galleryPath, file)).size,
          modified: fs.statSync(path.join(galleryPath, file)).mtime
        }));
      
      res.json({ images });
    } else {
      res.json({ images: [] });
    }
  } catch (error) {
    res.status(500).json({ error: 'Error listing images' });
  }
});

module.exports = router;