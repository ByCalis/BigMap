import express from "express";
import cors from "cors";
import { LowSync } from "lowdb";
import { JSONFileSync } from "lowdb/node"; 

const app = express();
app.use(cors());
app.use(express.json());

// Datenbank initialisieren
const adapter = new JSONFileSync("db.json");
const db = new LowSync(adapter);
db.read();
db.data ||= { users: [] };

// Login
app.post("/login", (req, res) => {
  const { username, password } = req.body;
  const user = db.data.users.find((u) => u.username === username && u.password === password);
  if (user) {
    res.json({ success: true });
  } else {
    res.status(401).json({ error: "Ungültige Zugangsdaten" });
  }
});

// Fortschritt speichern
app.post("/progress", (req, res) => {
  const { username, visited } = req.body;
  const user = db.data.users.find((u) => u.username === username);
  if (!user) return res.status(404).json({ error: "User nicht gefunden" });

  user.visited = visited;
  db.write();
  res.json({ success: true });
});

// Fortschritt abrufen
app.get("/progress/:username", (req, res) => {
  const user = db.data.users.find((u) => u.username === req.params.username);
  if (!user) return res.status(404).json({ error: "User nicht gefunden" });

  res.json({ visited: user.visited || [] });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`🟢 Backend läuft auf http://localhost:${PORT}`);
});
