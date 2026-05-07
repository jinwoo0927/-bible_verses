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

  // Predefined nature images for verses
  const NATURE_IMAGES = [
    "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1426604966848-d7adac402bff?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1418065460487-3e41a6c8eafc?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1505765050516-f72dcac9c60e?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1439853949127-fa647821eba0?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1455218873509-80973a5263ca?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1470770841072-f978ccc4d0e4?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1422493757035-1e5e03946bef?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1504893524553-b8c67ce073b0?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1433838552652-f9a46b332c40?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1453791052107-5c843da62d97?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1500530855697-b586d89ba560?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1431794062232-2a99a5431c6c?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1434725039720-aaad6dd32dfe?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1473773508845-188df298d2d1?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1465056836041-7f43ac27dcb5?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1506744626753-1fa7604d4122?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1504958189871-0021cbae6d76?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1495442340801-443314480ef4?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1483728642387-6c3ba6c6b870?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1490682143684-14369e18dce8?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1446329813274-7c9036bb9a1f?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1486915309851-b0a5c4ec2646?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1494500764479-0c8f2919a3d4?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1475924156734-49c17f96cafa?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1483081685816-5bc77b94b005?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1508614589041-8f5b5ba92af1?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1503803548695-c2a7b4a5b875?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1419332563691-1cb1115b81ae?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1430488665383-71a2a4b87ae9?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1442115599818-47209930f305?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1445307049449-74e7fc718227?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1463693396721-8ca0cfa2b3b5?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1438786657495-640937046d18?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1470240731273-7821a6eeb6bd?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1445264618000-f1e069c5920f?auto=format&fit=crop&w=800&q=80"
  ];

  const FALLBACK_VERSES = [
    { text: "여호와는 나의 목자시니 내게 부족함이 없으리로다", ref: "시편 23:1", engText: "The Lord is my shepherd, I lack nothing.", engRef: "Psalm 23:1" },
    { text: "수고하고 무거운 짐 진 자들아 다 내게로 오라 내가 너희를 쉬게 하리라", ref: "마태복음 11:28", engText: "Come to me, all you who are weary and burdened, and I will give you rest.", engRef: "Matthew 11:28" },
    { text: "너희 염려를 다 주께 맡기라 이는 그가 너희를 돌보심이라", ref: "베드로전서 5:7", engText: "Cast all your anxiety on him because he cares for you.", engRef: "1 Peter 5:7" },
    { text: "두려워하지 말라 내가 너와 함께 함이라 놀라지 말라 나는 네 하나님이 됨이라", ref: "이사야 41:10", engText: "So do not fear, for I am with you; do not be dismayed, for I am your God.", engRef: "Isaiah 41:10" },
    { text: "나의 영혼아 잠잠히 하나님만 바라라 무릇 나의 소망이 그로부터 나오는도다", ref: "시편 62:5", engText: "Yes, my soul, find rest in God; my hope comes from him.", engRef: "Psalm 62:5" },
    { text: "우리가 알거니와 하나님을 사랑하는 자 곧 그의 뜻대로 부르심을 입은 자들에게는 모든 것이 합력하여 선을 이루느니라", ref: "로마서 8:28", engText: "And we know that in all things God works for the good of those who love him, who have been called according to his purpose.", engRef: "Romans 8:28" },
    { text: "아무 것도 염려하지 말고 다만 모든 일에 기도와 간구로, 너희 구할 것을 감사함으로 하나님께 아뢰라", ref: "빌립보서 4:6", engText: "Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God.", engRef: "Philippians 4:6" },
    { text: "내게 능력 주시는 자 안에서 내가 모든 것을 할 수 있느니라", ref: "빌립보서 4:13", engText: "I can do all this through him who gives me strength.", engRef: "Philippians 4:13" },
    { text: "평안을 너희에게 끼치노니 곧 나의 평안을 너희에게 주노라 내가 너희에게 주는 것은 세상이 주는 것과 같지 아니하니라", ref: "요한복음 14:27", engText: "Peace I leave with you; my peace I give you. I do not give to you as the world gives. Do not let your hearts be troubled and do not be afraid.", engRef: "John 14:27" },
    { text: "사람이 감당할 시험 밖에는 너희가 당한 것이 없나니 오직 하나님은 미쁘사 너희가 감당하지 못할 시험 당함을 허락하지 아니하시고", ref: "고린도전서 10:13", engText: "No temptation has overtaken you except what is common to mankind. And God is faithful; he will not let you be tempted beyond what you can bear.", engRef: "1 Corinthians 10:13" },
    { text: "항상 기뻐하라 쉬지 말고 기도하라 범사에 감사하라", ref: "데살로니가전서 5:16-18", engText: "Rejoice always, pray continually, give thanks in all circumstances.", engRef: "1 Thessalonians 5:16-18" },
    { text: "네 길을 여호와께 맡기라 그를 의지하면 그가 이루시고", ref: "시편 37:5", engText: "Commit your way to the Lord; trust in him and he will do this.", engRef: "Psalm 37:5" },
    { text: "여호와를 기뻐하라 그가 네 마음의 소원을 네게 이루어 주시리로다", ref: "시편 37:4", engText: "Take delight in the Lord, and he will give you the desires of your heart.", engRef: "Psalm 37:4" },
    { text: "눈물을 흘리며 씨를 뿌리는 자는 기쁨으로 거두리로다", ref: "시편 126:5", engText: "Those who sow with tears will reap with songs of joy.", engRef: "Psalm 126:5" },
    { text: "하나님이 우리에게 주신 것은 두려워하는 마음이 아니요 오직 능력과 사랑과 절제하는 마음이니", ref: "디모데후서 1:7", engText: "For the Spirit God gave us does not make us timid, but gives us power, love and self-discipline.", engRef: "2 Timothy 1:7" },
    { text: "주 앞에서 낮추라 그리하면 주께서 너희를 높이시리라", ref: "야고보서 4:10", engText: "Humble yourselves before the Lord, and he will lift you up.", engRef: "James 4:10" },
    { text: "야훼는 나의 빛, 나의 구원이시니 내가 누구를 두려워하리요", ref: "시편 27:1", engText: "The Lord is my light and my salvation— whom shall I fear?", engRef: "Psalm 27:1" },
    { text: "믿음은 바라는 것들의 실상이요 보이지 않는 것들의 증거니", ref: "히브리서 11:1", engText: "Now faith is confidence in what we hope for and assurance about what we do not see.", engRef: "Hebrews 11:1" },
    { text: "사랑은 오래 참고 사랑은 온유하며 시기하지 아니하며 사랑은 자랑하지 아니하며", ref: "고린도전서 13:4", engText: "Love is patient, love is kind. It does not envy, it does not boast, it is not proud.", engRef: "1 Corinthians 13:4" },
    { text: "새 계명을 너희에게 주노니 서로 사랑하라 내가 너희를 사랑한 것 같이 너희도 서로 사랑하라", ref: "요한복음 13:34", engText: "A new command I give you: Love one another. As I have loved you, so you must love one another.", engRef: "John 13:34" },
    { text: "그런즉 누구든지 그리스도 안에 있으면 새로운 피조물이라 이전 것은 지나갔으니 보라 새 것이 되었도다", ref: "고린도후서 5:17", engText: "Therefore, if anyone is in Christ, the new creation has come: The old has gone, the new is here!", engRef: "2 Corinthians 5:17" },
    { text: "이는 내 생각이 너희의 생각과 다르며 내 길은 너희의 길과 다름이니라 여호와의 말씀이니라", ref: "이사야 55:8", engText: "For my thoughts are not your thoughts, neither are your ways my ways, declares the Lord.", engRef: "Isaiah 55:8" },
    { text: "너는 마음을 다하여 여호와를 신뢰하고 네 명철을 의지하지 말라", ref: "잠언 3:5", engText: "Trust in the Lord with all your heart and lean not on your own understanding.", engRef: "Proverbs 3:5" },
    { text: "주의 말씀은 내 발에 등이요 내 길에 빛이니이다", ref: "시편 119:105", engText: "Your word is a lamp for my feet, a light on my path.", engRef: "Psalm 119:105" },
    { text: "나의 힘이신 여호와여 내가 주를 사랑하나이다", ref: "시편 18:1", engText: "I love you, Lord, my strength.", engRef: "Psalm 18:1" }
  ];

  // API: Gemini Verse Seeding
  app.post("/api/seed-verses", async (req, res) => {
    console.log("⚡ AI Seeding Request Received:", req.body);
    const { batchSize = 25, startOrder = 1, useFallbackOnly = false } = req.body;
    const apiKey = process.env.GEMINI_API_KEY;

    if (!supabase) {
      console.error("❌ Supabase client missing on server");
      return res.status(500).json({ error: "DB 연결 설정이 누락되었습니다." });
    }

    let verses: any[] = [];

    // Try Gemini AI generation first, unless fallback is explicitly requested
    if (apiKey && !useFallbackOnly) {
      try {
        console.log("🔑 Checking API Key...");
        const ai = new GoogleGenAI({ apiKey });
        
        console.log("📝 Prompting Gemini for", batchSize, "verses...");
        const prompt = `당신은 지혜로운 성경 전문가입니다. 현대인들에게 큰 위로와 용기를 주는 성경 말씀 ${batchSize}개를 무작위로 선정하여 JSON 배열로 출력해주세요.
        출력 형식 (반드시 이 JSON 필드를 지켜주세요):
        [
          {
            "text": "성경 구절 본문 (한국어)",
            "ref": "출처 (예: 시편 23:1)",
            "engText": "Verse text in English",
            "engRef": "English source (e.g. Psalm 23:1)"
          }
        ]
        
        주의: 오직 JSON 데이터만 출력하고 다른 설명은 하지 마세요. 'img' 필드는 생성하지 마세요.`;
        
        const response = await ai.models.generateContent({
          model: 'gemini-1.5-flash',
          contents: prompt
        });
        console.log("⏳ Gemini response received, parsing...");
        const text = response.text || "";
        
        console.log("📄 Raw Text from AI:", text.substring(0, 100) + "...");

        const match = text.match(/\[[\s\S]*\]/);
        if (match) {
          verses = JSON.parse(match[0]);
          console.log(`✅ Parsed ${verses.length} verses from AI.`);
        } else {
          console.error("❌ No JSON array found in Gemini response");
        }
      } catch (err: any) {
        console.error("🚨 AI Generation failed (Fallback will be used):", err.message);
      }
    } else if (useFallbackOnly) {
      console.log("⚠️ Explicitly requested to use fallback predefined verses.");
    } else {
      console.log("⚠️ No GEMINI_API_KEY found. Falling back to default list.");
    }

    // If AI failed, key was missing, or explicitly requested, use fallback DB
    if (verses.length === 0) {
      console.log("♻️ Using fallback predefined verses");
      // Pick random verses from fallback, avoid duplicates
      const shuffled = [...FALLBACK_VERSES].sort(() => 0.5 - Math.random());
      verses = shuffled.slice(0, batchSize);
    }

    try {
      // Fetch max order from database to prevent unique constraint violations
      let maxOrder = 0;
      const { data: maxVerses, error: maxError } = await supabase
        .from('verses')
        .select('order')
        .order('order', { ascending: false })
        .limit(1);
        
      if (!maxError && maxVerses && maxVerses.length > 0) {
        maxOrder = maxVerses[0].order || 0;
      }

      // Ensure order and add random predefined nature images to fix hallucination bug
      verses = verses.map((v: any, index: number) => ({
        text: v.text,
        ref: v.ref,
        engText: v.engText,
        engRef: v.engRef,
        img: NATURE_IMAGES[Math.floor(Math.random() * NATURE_IMAGES.length)],
        order: maxOrder + 1 + index
      }));

      console.log(`📤 Inserting ${verses.length} verses into Supabase... (Starting order: ${maxOrder + 1})`);
      const { data, error: insertError } = await supabase.from('verses').insert(verses).select();
      
      if (insertError) {
        console.error("❌ Supabase insertion failed:", insertError);
        return res.status(500).json({ error: `DB 저장 실패: ${insertError.message}` });
      }
      
      console.log(`🎉 Success! Inserted ${data?.length} verses.`);
      res.json({ success: true, count: data?.length || verses.length });
    } catch (err: any) {
      console.error("🚨 Critical seeding failure:", err);
      res.status(500).json({ error: "데이터베이스에 저장하는 중 오류가 발생했습니다." });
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
