import { createClient } from "@supabase/supabase-js";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
dotenv.config();

const supabase = createClient(
  process.env.VITE_SUPABASE_URL as string,
  process.env.SUPABASE_SERVICE_ROLE_KEY as string
);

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
    "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1422493757035-1e5e03946bef?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1444464666168-49b626d49c97?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1476820865390-c52aeebb9891?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1470813740244-df37b8c1edcb?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1504893524553-b8c67ce073b0?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1533314275038-f1e10de874e0?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1433838552652-f9a46b332c40?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1453791052107-5c843da62d97?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1414609245224-afa02bfb3fda?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1500530855697-b586d89ba560?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1431794062232-2a99a5431c6c?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1434725039720-aaad6dd32dfe?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1428908728789-d2de25dbd4e2?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1473773508845-188df298d2d1?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1510766324208-1f196be0ab4a?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1444084316824-dc26d6657664?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1465056836041-7f43ac27dcb5?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1498429089531-15fe9cb97e1a?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1532153975070-2e9ab71f1b14?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1506744626753-1fa7604d4122?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1504958189871-0021cbae6d76?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1495442340801-443314480ef4?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1483728642387-6c3ba6c6b870?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1490682143684-14369e18dce8?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1481219084792-5eb592bf1efd?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1516541196182-6bdb0516ed27?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1497271679421-ce9c3d6a31da?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1480053915153-f7253503db4c?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1506544777-64cfbeaef565?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1506260408121-e353d10b87c7?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1540206395-68808572332f?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1528629297340-d1d466945dc5?auto=format&fit=crop&w=800&q=80"
];

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function run() {
  console.log("Fetching max order...");
  let maxOrder = 0;
  const { data: maxVerses, error: maxError } = await supabase
    .from("verses")
    .select("order")
    .order("order", { ascending: false })
    .limit(1);

  if (!maxError && maxVerses && maxVerses.length > 0) {
    maxOrder = maxVerses[0].order || 0;
  }
  console.log("Current max order:", maxOrder);

  const BATCHES = 10;
  const BATCH_SIZE = 30;

  console.log("Starting concurrent batches...");
  const promises = [];
  for (let i = 0; i < BATCHES; i++) {
    promises.push((async (batchNum) => {
      console.log(`Generating batch ${batchNum}/${BATCHES}...`);
      const prompt = `당신은 지혜로운 성경 전문가입니다. 현대인들에게 큰 위로와 용기를 주는 성경 말씀 ${BATCH_SIZE}개를 무작위로 선정하여 JSON 배열로 출력해주세요. 이전에 출력했던 구절들과 최대한 겹치지 않게 아주 다양하고 생소한 구절들도 포함시켜주세요 (잠언, 전도서, 아가, 구약 선지서 등 포함).
출력 형식 (반드시 이 JSON 필드를 지켜주세요):
[
  {
    "text": "성경 구절 본문 (한국어)",
    "ref": "출처 (예: 시편 23:1)",
    "engText": "Verse text in English",
    "engRef": "English source (e.g. Psalm 23:1)"
  }
]
주의: 오직 JSON 데이터만 출력하고 다른 설명 코멘트는 절대 하지 마세요. Markdown \`\`\`json 도 사용하지 마세요.`;

      try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt
        });
        let text = response.text || "";
        const match = text.match(/\[[\s\S]*\]/);
        if (match) {
          text = match[0];
        }
        const verses = JSON.parse(text);
        
        const payload = verses.map((v: any, idx: number) => ({
          text: v.text,
          ref: v.ref,
          engText: v.engText,
          engRef: v.engRef,
          img: NATURE_IMAGES[Math.floor(Math.random() * NATURE_IMAGES.length)],
          order: maxOrder + 1 + (batchNum * BATCH_SIZE) + idx
        }));

        console.log(`Inserting ${payload.length} verses from batch ${batchNum}...`);
        const { error } = await supabase.from("verses").insert(payload);
        if (error) {
          console.error(`Error inserting batch ${batchNum}:`, error.message);
        } else {
          console.log(`Batch ${batchNum} inserted successfully.`);
        }
      } catch (e) {
        console.error(`Batch ${batchNum} error:`, e.message || String(e).substring(0,50));
      }
    })(i));
  }
  
  await Promise.all(promises);
  console.log("Done.");
}

run();
