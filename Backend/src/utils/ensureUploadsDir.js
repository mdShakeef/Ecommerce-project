const fs = require('fs');
const path = require('path');

/**
 * Ensure uploads directory exists
 * Creates the directory if it doesn't exist
 */
const ensureUploadsDir = () => {
  const uploadsDir = path.join(__dirname, '../../uploads');
  
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
    console.log('✅ Uploads directory created:', uploadsDir);
  } else {
    console.log('✅ Uploads directory exists:', uploadsDir);
  }
};

module.exports = ensureUploadsDir;
