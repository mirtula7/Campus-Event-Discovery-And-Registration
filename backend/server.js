const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/api/auth/forgot-password", (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({
      message: "Email is required"
    });
  }

  res.json({
    message: "Password reset request received successfully"
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});