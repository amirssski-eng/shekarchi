import express from "express";
import cors from "cors";
import helmet from "helmet";
import multer from "multer";

const app = express();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 8 * 1024 * 1024 } });
app.use(helmet());
app.use(cors({ origin: true }));
app.use(express.json({ limit: "1mb" }));

app.get("/", (_req, res) => res.json({
  name: "Shekarchi Price API",
  status: "running",
  message: "API is online. Price providers are not connected yet."
}));
app.get("/health", (_req, res) => res.json({ ok: true, service: "shekarchi-api" }));

app.get("/v1/search", async (req, res) => {
  const q = String(req.query.q || "").trim();
  if (!q) return res.status(400).json({ error: "query_required" });
  // Deliberately return no fabricated offers. Connect verified merchant feeds here.
  return res.json({
    query: q,
    offers: [],
    providers: [],
    message: "No verified store data source is connected."
  });
});

app.post("/v1/search/image", upload.single("file"), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: "image_required" });
  return res.status(501).json({
    error: "vision_provider_not_configured",
    message: "Image recognition requires a configured vision provider."
  });
});

const port = Number(process.env.PORT || 3000);
app.listen(port, "0.0.0.0", () => console.log(`Shekarchi API listening on ${port}`));
