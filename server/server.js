const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

async function startServer() {

  const uri = process.env.MONGO_URI;
  await mongoose.connect(uri);
  console.log('MongoDB Connected');

  app.use('/api/posts', require('./routes/posts'));

  app.listen(process.env.PORT || 5000, () => console.log('Server running on 5000'));
}

startServer().catch(err => console.log('Error:', err));