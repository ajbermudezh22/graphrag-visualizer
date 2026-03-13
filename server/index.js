const express = require("express");
const cors = require("cors");
const { nodes, edges } = require("./data/mockGraph");

const app = express();
const PORT = 3001;

app.use(cors());

app.get("/api/graph", (_req, res) => {
  res.json({ nodes, edges });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
