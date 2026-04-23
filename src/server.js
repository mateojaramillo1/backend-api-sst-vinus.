require("dotenv").config();

const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/auth.routes");
const { getDb } = require("./db/mongo.client");

const app = express();
const port = Number(process.env.PORT || 3000);

app.use(cors());
app.use(express.json());

app.get("/api/health", async (req, res) => {
  try {
    const db = await getDb();
    await db.command({ ping: 1 });
    return res.status(200).json({ status: "ok" });
  } catch (error) {
    return res.status(500).json({ status: "error", message: error.message });
  }
});

app.use("/api/v1/auth", authRoutes);

app.listen(port, () => {
  console.log(`API SST VINUS ejecutandose en http://localhost:${port}`);
});


