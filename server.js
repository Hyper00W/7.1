const express = require('express');
const path = require('path');
const app = express();
const PORT = 5000;

const products = [
  { id: 1, name: 'Laptop', price: 70000 },
  { id: 2, name: 'Phone', price: 30000 },
  { id: 3, name: 'Headphones', price: 2000 },
];

// API endpoint
app.get('/api/products', (req, res) => {
  res.json(products);
});

// Serve frontend files
app.use(express.static(path.join(__dirname, 'public')));

app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
