const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/email/create", (req, res) => {
  const email =
    Math.random().toString(36).substring(2, 10) + "@graphicx.store";
  res.json({ email });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
