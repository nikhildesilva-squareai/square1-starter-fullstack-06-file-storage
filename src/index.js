// TODO: Set up Express server with file upload routes

const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const filesRouter = require('./routes/files');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// TODO: Mount the files router
app.use('/api/files', filesRouter);

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Only start server if not in test mode
if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = app;
