import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import { createClient } from "@supabase/supabase-js";
import multer from "multer";

async function startServer() {
  const app = express();
  const PORT = 3000;
  const upload = multer({ storage: multer.memoryStorage() });

  app.use(express.json());

  // Supabase initialized optionally on server
  const supabaseUrl = process.env.VITE_SUPABASE_URL || "";
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
  let supabase: any = null;

  if (supabaseUrl && supabaseServiceKey) {
    supabase = createClient(supabaseUrl, supabaseServiceKey);
    console.log("🟢 Supabase Server Client Initialized");
  }

  // API: Health Check
  app.get("/api/health", (req, res) => {
    res.json({ 
      status: "ok", 
      mode: process.env.NODE_ENV || "development" 
    });
  });

  // API: Upload Proxy (Supabase version)
  app.post("/api/upload", upload.single("image"), async (req: any, res) => {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });
    if (!supabase) return res.status(500).json({ error: "Server Supabase not configured" });

    try {
      const fileName = `ads/${Date.now()}_${req.file.originalname.replace(/\s+/g, '_')}`;
      
      const { data, error } = await supabase.storage
        .from('images') // Assumes a bucket named 'images'
        .upload(fileName, req.file.buffer, {
          contentType: req.file.mimetype,
          upsert: true
        });

      if (error) throw error;

      const { data: { publicUrl } } = supabase.storage
        .from('images')
        .getPublicUrl(fileName);

      console.log(`✅ Upload success: ${publicUrl}`);
      res.json({ url: publicUrl });
    } catch (err: any) {
      console.error("Upload proxy error:", err);
      res.status(500).json({ error: err.message });
    }
  });

  // API: Gemini Verse Seeding
  app.post("/api/seed-verses", async (req, res) => {
    const { batchSize = 10, startOrder = 1 } = req.body;
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) return res.status(500).json({ error: "GEMINI_API_KEY is not configured" });

    try {
      const ai = new GoogleGenAI({ apiKey });
      const prompt = `Generate ${batchSize} Bible verses as JSON array with text, ref, engText, engRef, img, order (starting ${startOrder}). Focus on comfort.`;
      
      const response = await ai.models.generateContent({
        model: "gemini-1.5-flash",
        contents: [{ role: "user", parts: [{ text: prompt }] }]
      });

      const match = (response.text || "").match(/\[[\s\S]*\]/);
      if (!match) throw new Error("Invalid AI response format");
      
      const verses = JSON.parse(match[0]);
      
      if (supabase) {
        const { error } = await supabase.from('verses').insert(verses);
        if (error) throw error;
      }

      res.json({ success: true, count: verses.length });
    } catch (err: any) {
      console.error("Seeding error:", err);
      res.status(500).json({ error: err.message });
    }
  });

  // Static files and Vite
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 Production Server Ready on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch(err => {
  console.error("FATAL: Server failed to start:", err);
});
