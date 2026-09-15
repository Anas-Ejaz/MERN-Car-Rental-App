// const express = require('express');
// const mongoose = require('mongoose');
// const cors = require('cors');
// const path = require('path');
// require('dotenv').config();

// const authRouter = require('./routes/authRouter');
// const carRouter = require('./routes/carRouter');
// const bookingRouter = require('./routes/bookingRouter');
// const adminRouter = require('./routes/adminRouter');

// const app = express();

// app.use(cors());
// app.use(express.json());
// app.use('/public', express.static(path.join(__dirname, 'public')));

// // Connect to MongoDB
// mongoose.connect('mongodb://127.0.0.1:27017/CarRent')
//   .then(() => console.log('MongoDB Connected Successfully'))
//   .catch(err => console.error('MongoDB Connection Error:', err));

// // Route Definitions
// app.use('/api/auth', authRouter);
// app.use('/api/cars', carRouter);
// app.use('/api/bookings', bookingRouter);
// app.use('/api/admin', adminRouter);

// const PORT = 5000;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));




const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const authRouter = require('./routes/authRouter');
const carRouter = require('./routes/carRouter');
const bookingRouter = require('./routes/bookingRouter');
const adminRouter = require('./routes/adminRouter');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/public', express.static(path.join(__dirname, 'public')));

// Connect to MongoDB (Uses MongoDB Atlas in production, local fallback for development)
const MONGO_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/CarRent';
mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB Connected Successfully'))
  .catch(err => console.error('MongoDB Connection Error:', err));

// Route Definitions
app.use('/api/auth', authRouter);
app.use('/api/cars', carRouter);
app.use('/api/bookings', bookingRouter);
app.use('/api/admin', adminRouter);

// Local development listener (Vercel will ignore this and use module.exports)
const PORT = process.env.PORT || 5000;
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

// Export app for Vercel Serverless Functions
module.exports = app;