const express = require('express');
const path = require('path');
const fs = require('fs');
const router = express.Router();

// Serve estimate PDFs
router.get('/estimates/:filename', (req, res) => {
  try {
    const filename = req.params.filename;
    const filePath = path.resolve(__dirname, '../../public/files/estimates', filename);
    
    if (fs.existsSync(filePath)) {
      res.sendFile(filePath);
    } else {
      res.status(404).json({ error: 'Estimate file not found' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Error serving estimate file' });
  }
});

// Serve price list PDFs
router.get('/pricelist/:filename', (req, res) => {
  try {
    const filename = req.params.filename;
    const filePath = path.resolve(__dirname, '../../public/files/pricelist', filename);
    
    if (fs.existsSync(filePath)) {
      res.sendFile(filePath);
    } else {
      res.status(404).json({ error: 'Price list file not found' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Error serving price list file' });
  }
});

// List available files (for admin)
router.get('/list/:type', (req, res) => {
  try {
    const type = req.params.type; // 'estimates' or 'pricelist'
    const dirPath = path.resolve(__dirname, `../../public/files/${type}`);
    
    if (fs.existsSync(dirPath)) {
      const files = fs.readdirSync(dirPath)
        .filter(file => file.toLowerCase().endsWith('.pdf'))
        .map(file => ({
          filename: file,
          url: `/api/files/${type}/${file}`,
          size: fs.statSync(path.join(dirPath, file)).size,
          modified: fs.statSync(path.join(dirPath, file)).mtime
        }));
      
      res.json({ files });
    } else {
      res.json({ files: [] });
    }
  } catch (error) {
    res.status(500).json({ error: 'Error listing files' });
  }
});

module.exports = router;