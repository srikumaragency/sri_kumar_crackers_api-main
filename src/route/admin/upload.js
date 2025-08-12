const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const router = express.Router();

// Configure multer for image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = path.resolve(__dirname, '../../public/asset/gallery');
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    // Keep original filename or generate unique name
    const uniqueName = req.body.filename || `${Date.now()}-${file.originalname}`;
    cb(null, uniqueName);
  }
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    // Check file type
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed!'), false);
    }
  }
});

// Upload single product image
router.post('/image', upload.single('image'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No image file provided' });
    }

    const imageUrl = `/api/image/gallery/${req.file.filename}`;
    
    res.json({
      success: true,
      message: 'Image uploaded successfully',
      filename: req.file.filename,
      url: imageUrl,
      path: req.file.path,
      size: req.file.size
    });
  } catch (error) {
    res.status(500).json({ error: 'Error uploading image', details: error.message });
  }
});

// Upload multiple product images
router.post('/images', upload.array('images', 10), (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ error: 'No image files provided' });
    }

    const uploadedImages = req.files.map(file => ({
      filename: file.filename,
      url: `/api/image/gallery/${file.filename}`,
      size: file.size
    }));

    res.json({
      success: true,
      message: `${req.files.length} images uploaded successfully`,
      images: uploadedImages
    });
  } catch (error) {
    res.status(500).json({ error: 'Error uploading images', details: error.message });
  }
});

// Configure multer for price list uploads
const priceListStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = path.resolve(__dirname, '../../public/files/pricelist');
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    // Use provided filename or default to 'pricelist.pdf'
    const filename = req.body.filename || 'pricelist.pdf';
    cb(null, filename);
  }
});

const priceListUpload = multer({
  storage: priceListStorage,
  limits: {
    fileSize: 50 * 1024 * 1024 // 50MB limit for PDFs
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/pdf') {
      cb(null, true);
    } else {
      cb(new Error('Only PDF files are allowed for price lists!'), false);
    }
  }
});

// Upload price list PDF
router.post('/pricelist', priceListUpload.single('pricelist'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No PDF file provided' });
    }

    res.json({
      success: true,
      message: 'Price list uploaded successfully',
      filename: req.file.filename,
      url: `/api/files/pricelist/${req.file.filename}`,
      size: req.file.size
    });
  } catch (error) {
    res.status(500).json({ error: 'Error uploading price list', details: error.message });
  }
});

// Delete image
router.delete('/image/:filename', (req, res) => {
  try {
    const filename = req.params.filename;
    const imagePath = path.resolve(__dirname, '../../public/asset/gallery', filename);
    
    if (fs.existsSync(imagePath)) {
      fs.unlinkSync(imagePath);
      res.json({ success: true, message: 'Image deleted successfully' });
    } else {
      res.status(404).json({ error: 'Image not found' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Error deleting image', details: error.message });
  }
});

// Delete price list
router.delete('/pricelist/:filename', (req, res) => {
  try {
    const filename = req.params.filename;
    const filePath = path.resolve(__dirname, '../../public/files/pricelist', filename);
    
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
      res.json({ success: true, message: 'Price list deleted successfully' });
    } else {
      res.status(404).json({ error: 'Price list not found' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Error deleting price list', details: error.message });
  }
});

module.exports = router;