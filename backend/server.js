import express from "express";
import cors from "cors";
import { LowSync } from "lowdb";
import { JSONFileSync } from "lowdb/node"; // ✅ das ist wichtig!

const app = express();
app.use(cors());
app.use(express.json());

const adapter = new JSONFileSync("db.json");
const db = new LowSync(adapter);
db.read();
db.data ||= { users: [] };

app.post("/login", (req, res) => {
  const { username, password } = req.body;
  const user = db.data.users.find((u) => u.username === username && u.password === password);
  if (user) {
    res.json({ success: true });
  } else {
    res.status(401).json({ error: "Ungültige Zugangsdaten" });
  }
});

app.post("/progress", (req, res) => {
  const { username, visited } = req.body;
  let user = db.data.users.find((u) => u.username === username);
  if (!user) {
    return res.status(404).json({ error: "User nicht gefunden" });
  }
  user.visited = visited;
  db.write();
  res.json({ success: true });
});

app.get("/progress/:username", (req, res) => {
  const user = db.data.users.find((u) => u.username === req.params.username);
  if (!user) return res.status(404).json({ error: "User nicht gefunden" });
  res.json({ visited: user.visited || [] });
});

app.listen(3001, () => {
  console.log("🟢 Backend läuft auf http://localhost:3001");
});
