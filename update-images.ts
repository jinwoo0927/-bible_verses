import { createClient } from "@supabase/supabase-js";
import fs from "fs";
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

async function run() {
  console.log("Updating server.ts...");
  let f = fs.readFileSync("server.ts", "utf-8");
  const match = f.match(/  const NATURE_IMAGES = \[\s*[\s\S]*?\];/);
  if (match) {
    const newStr = "  const NATURE_IMAGES = [\n" + NATURE_IMAGES.map(v => `    "${v}"`).join(",\n") + "\n  ];";
    f = f.replace(match[0], newStr);
    fs.writeFileSync("server.ts", f);
    console.log("Replaced NATURE_IMAGES in server.ts");
  }

  console.log("Fetching all verses to fix their images...");
  const { data: verses, error } = await supabase.from("verses").select("id, img");
  if (error) {
    console.error("Error fetching verses:", error);
    return;
  }
  
  console.log(`Fixing images for ${verses.length} verses...`);
  const promises = [];
  
  for (const v of verses) {
    const randomImg = NATURE_IMAGES[Math.floor(Math.random() * NATURE_IMAGES.length)];
    promises.push(
      supabase.from("verses").update({ img: randomImg }).eq("id", v.id)
    );
  }
  
  for (let i = 0; i < promises.length; i += 50) {
     const batch = promises.slice(i, i + 50);
     await Promise.all(batch);
     console.log(`Updated max ${i + 50} verses...`);
  }
  
  console.log("All verses fixed!");
}
run();
