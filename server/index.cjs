const express = require("express");
const app = express();

// Allow the server to read JSON sent by your form.
app.use(express.json());

// Test that the backend can respond.
app.get("/api/staff/test", (req, res) => {
  res.json({ message: "React connected to Express!" });
});

// Start listening for requests.
app.listen(5000, () => {
  console.log("Backend running at http://localhost:5000");
});