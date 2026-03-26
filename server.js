const express = require("express");
const bodyParser = require("body-parser");
const supabase = require("./supabase");

const app = express();

app.use(bodyParser.json());
app.use(express.static("public"));

app.post("/contact", async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: "All fields are required" });
  }

  const { error } = await supabase
    .from("contacts")
    .insert([{ name, email, message }]);

  if (error) {
    console.error(error);
    return res.status(500).json({ error: error.message });
  }

  res.json({ success: true, message: "Saved" });
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));