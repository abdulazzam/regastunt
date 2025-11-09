const express = require('express');
const multer = require('multer');
const cors = require('cors');
require('dotenv').config();


const app = express();
const port = 3001;

// Set up Multer storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'bucketServer/uploads/'); // specify the directory where files will be stored
  },
  filename: function (req, file, cb) {
    cb(null, `${Date.now()}.jpg`); // set unique file name
  },
});

const upload = multer({ storage: storage });

// Serve static files from the 'uploads' directory
app.use('/uploads', express.static('bucketServer/uploads'));

// Use CORS middleware
app.use(cors());

// Set up a simple route for file upload
app.post('/upload', upload.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No file uploaded' });
  }

  const filePath = process.env.NEXT_PUBLIC_BUCKET_URL + "/" + req.file.path.split('/').slice(1).join('/');
  return res.json({ message: 'File uploaded successfully', filePath });
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
