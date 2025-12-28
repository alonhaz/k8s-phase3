const express = require("express");
const app = express();

app.get("/", (req, res) => res.send("Hello from Phase 3 🚀"));
app.get("/healthz", (req, res) => res.status(200).send("ok"));

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`listening on ${port}`));
