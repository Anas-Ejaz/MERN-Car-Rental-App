// const multer = require('multer');
// const path = require('path');
// const fs = require('fs');

// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     const dir = './public/uploads/';
//     if (!fs.existsSync(dir)) {
//       fs.mkdirSync(dir, { recursive: true });
//     }
//     cb(null, dir);
//   },
//   filename: (req, file, cb) => {
//     cb(null, `${Date.now()}-${path.basename(file.originalname)}`);
//   }
// });

// const upload = multer({ storage });
// module.exports = upload;




const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const multer = require('multer');

// Cloudinary automatically reads process.env.CLOUDINARY_URL

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: 'car-rental-fleet',
    allowed_formats: ['jpg', 'png', 'jpeg', 'avif', 'webp']
  }
});

const upload = multer({ storage });
module.exports = upload;