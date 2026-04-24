const express = require('express');
const cors = require('cors');
require('dotenv').config();

const attractionsRoutes = require('./routes/attractions');

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// routes
app.use('/api/attractions', attractionsRoutes);

// health check
app.get('/', (req, res) => {
  res.json({ message: 'API is running' });
});

// error handler (global)
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal Server Error' });
});

// start server เฉพาะตอน dev
if (process.env.NODE_ENV !== 'production') {
  const PORT = process.env.PORT || 3333;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

// export สำหรับ Vercel
module.exports = app;