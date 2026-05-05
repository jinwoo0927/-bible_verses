
import { GoogleGenAI } from "@google/genai";
import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc, getDocs, query, orderBy, limit } from "firebase/firestore";
import { getAuth, signInAnonymously } from "firebase/auth";
import firebaseConfig from "../firebase-applet-config.json";
import * as dotenv from "dotenv";

dotenv.config();

const app = initializeApp(firebaseConfig);
const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
const auth = getAuth(app);

async function seed(batchSize: number, startOrder: number) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error("❌ ERROR: GEMINI_API_KEY is not set.");
    return;
  }

  console.log(`🚀 Starting AI Seeding: ${batchSize} verses starting from order ${startOrder}...`);
  
  const ai = new GoogleGenAI({ apiKey });
  const prompt = `Generate ${batchSize} encouraging and powerful Bible verses for a daily inspiration app. 
  Each verse MUST have:
  - text: The verse text in Korean (polished, modern translation)
  - ref: Korean reference (e.g., 시편 23:1)
  - engText: English version of the verse (NIV or ESV)
  - engRef: English reference (e.g., Psalm 23:1)
  - img: A high-quality Unsplash image URL related to the verse theme (nature, light, peace, mountains, etc.)
  - order: An integer starting from ${startOrder} to ${startOrder + batchSize - 1}

  Respond strictly in a JSON array format:
  [
    { "text": "...", "ref": "...", "engText": "...", "engRef": "...", "img": "...", "order": ... },
    ...
  ]`;

  try {
    // 1. Authenticate to bypass rules
    await signInAnonymously(auth);
    console.log("✅ Authenticated anonymously.");

    // 2. Generate content
    const response = await ai.models.generateContent({
      model: "gemini-1.5-flash", // Using flash for speed/cost
      contents: [{ role: "user", parts: [{ text: prompt }] }],
    });

    const text = response.text || "";
    const match = text.match(/\[[\s\S]*\]/);
    if (!match) throw new Error("Could not find JSON array in AI response");
    
    const verses = JSON.parse(match[0]);
    console.log(`✨ AI generated ${verses.length} verses.`);

    // 3. Save to Firestore
    for (const verse of verses) {
      const docRef = await addDoc(collection(db, "verses"), verse);
      console.log(`📝 Added Verse ${verse.order}: ${docRef.id}`);
    }

    console.log("🎉 Seeding complete!");
    
    // 4. Verify
    const q = query(collection(db, "verses"), orderBy("order", "desc"), limit(5));
    const snapshot = await getDocs(q);
    console.log("\n🔍 Verification (Last 5 Added):");
    snapshot.forEach(doc => {
      console.log(`- Order ${doc.data().order}: ${doc.data().ref}`);
    });

  } catch (error) {
    console.error("❌ Seeding failed:", error);
  } finally {
    process.exit();
  }
}

// Start seeding from 366 as requested
seed(15, 366);
