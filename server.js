const express = require("express");
const app = express();
const PORT = 3000;

// Sample API endpoint
app.get("/", (req, res) => {
  res.send("Welcome to My Delivery Platform 🚴‍♂️");
});

app.listen(PORT, () => {
  console.log('Server running at http://localhost:${PORT}');
});