import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";

// Simulation of the 'fsadexam' database
const db = new Database("fsadexam.db");

// Initialize the Ticket table
db.exec(`
  CREATE TABLE IF NOT EXISTS tickets (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    date TEXT NOT NULL,
    status TEXT NOT NULL
  )
`);

const app = express();
app.use(express.json());

const PORT = 3000;

/**
 * I. Insert records using a persistent object (simulated)
 */
app.post("/api/tickets", (req, res) => {
  const { name, date, status } = req.body;
  try {
    const stmt = db.prepare("INSERT INTO tickets (name, date, status) VALUES (?, ?, ?)");
    const info = stmt.run(name, date, status);
    res.json({ id: info.lastInsertRowid, name, date, status });
  } catch (error) {
    res.status(500).json({ error: "Failed to insert ticket" });
  }
});

/**
 * II. Update fields such as Name and Status based on the ID 
 * using HQL-style positional parameters (simulated with SQL ?)
 */
app.put("/api/tickets/:id", (req, res) => {
  const { id } = req.params;
  const { name, status } = req.body;
  
  try {
    // Positional parameters simulation: ? corresponds to positional arguments in run()
    const stmt = db.prepare("UPDATE tickets SET name = ?, status = ? WHERE id = ?");
    const info = stmt.run(name, status, id);
    
    if (info.changes > 0) {
      res.json({ message: "Ticket updated successfully", id, name, status });
    } else {
      res.status(404).json({ error: "Ticket not found" });
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to update ticket" });
  }
});

app.get("/api/tickets", (req, res) => {
  const tickets = db.prepare("SELECT * FROM tickets").all();
  res.json(tickets);
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static("dist"));
    app.get("*", (req, res) => {
      res.sendFile(path.resolve("dist/index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
