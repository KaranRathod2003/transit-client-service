import express from "express";
import dotenv from "dotenv";
import clientRoutes from "./routes/client.routes";


dotenv.config();

const app = express();
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({
    status: "UP",
    service: "transit-client-service",
    timestamp: new Date().toISOString()
  });
});

app.use(clientRoutes);

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Client Service running on port ${PORT}`);
});
