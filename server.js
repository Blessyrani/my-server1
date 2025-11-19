const express = require('express');
const app = express();

// Render gives the port automatically
const port = process.env.PORT || 9094;

// Basic route
app.get('/', (req, res) => {
  res.send('Hello, Render is working!');
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
