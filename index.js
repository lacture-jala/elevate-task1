const express = require('express');
const app = express();
const PORT = 3000;

// Middleware (optional logging)
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// Route
app.get('/', (req, res) => {
  res.json({ message: 'Hello from Node.js!' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
