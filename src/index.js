import express from "express";
import { generateSecretSanta } from "./controllers/SecretSantaController.js";
import { errorHandler } from "./errors/ErrorHandler.js";

const app = express();
const PORT = 3000;

app.get("/generate", generateSecretSanta);

// Error handling middleware
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
