// S3 Service removed - using local storage instead
// All files are now stored locally in public/files/ directory

const fs = require('fs');
const path = require('path');

const saveToLocalStorage = (filename, data, subfolder = 'estimates') => {
  return new Promise((resolve, reject) => {
    try {
      const localDir = path.resolve(__dirname, `../public/files/${subfolder}`);
      if (!fs.existsSync(localDir)) {
        fs.mkdirSync(localDir, { recursive: true });
      }
      const filePath = path.join(localDir, `${filename}.pdf`);
      fs.writeFileSync(filePath, data);
      resolve(filePath);
    } catch (error) {
      reject(error);
    }
  });
};

const getLocalFileUrl = (filename, subfolder = 'estimates') => {
  return `/api/files/${subfolder}/${filename}.pdf`;
};

module.exports = { 
  saveToLocalStorage, 
  getLocalFileUrl,
  // Legacy function names for compatibility
  uploadToS3: saveToLocalStorage,
  getSignedUrl: (filename) => Promise.resolve(getLocalFileUrl(filename))
};
