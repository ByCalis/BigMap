import express from "express";
import cors from "cors";
import low from "lowdb";
import FileSync from "lowdb/adapters/FileSync.js";

const app = express();
app.use(cors());
app.use(express.json());

const adapter = new FileSync("db.json");
const db = low(adapter);

db.defaults({ users: [] }).write();

// Login
app.post("/login", (req, res) => {
  const { username, password } = req.body;
  const user = db.get("users").find({ username, password }).value();
  if (user) {
    res.json({ success: true });
  } else {
    res.status(401).json({ error: "Ungültige Zugangsdaten" });
  }
});

// Fortschritt speichern
app.post("/progress", (req, res) => {
  const { username, visited } = req.body;
  const user = db.get("users").find({ username }).value();
  if (!user) return res.status(404).json({ error: "User nicht gefunden" });

  db.get("users").find({ username }).assign({ visited }).write();
  res.json({ success: true });
});

// Fortschritt abrufen
app.get("/progress/:username", (req, res) => {
  const user = db.get("users").find({ username: req.params.username }).value();
  if (!user) return res.status(404).json({ error: "User nicht gefunden" });

  res.json({ visited: user.visited || [] });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`🟢 Backend läuft auf http://localhost:${PORT}`);
});
