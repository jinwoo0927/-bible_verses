import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";
dotenv.config();

const supabase = createClient(
  process.env.VITE_SUPABASE_URL as string,
  process.env.SUPABASE_SERVICE_ROLE_KEY as string
);

const NATURE_IMAGE_IDS = [
  "1472214103451-9374bd1c798e",
  "1441974231531-c6227db76b6e",
  "1507525428034-b723cf961d3e",
  "1464822759023-fed622ff2c3b",
  "1470071459604-3b5ec3a7fe05",
  "1426604966848-d7adac402bff",
  "1418065460487-3e41a6c8eafc",
  "1472396961693-142e6e269027",
  "1505765050516-f72dcac9c60e",
  "1439853949127-fa647821eba0",
  "1511497584788-876760111969",
  "1447752875215-b2761acb3c5d",
  "1455218873509-80973a5263ca",
  "1490730141103-6cac27aaab94",
  "1470770841072-f978ccc4d0e4",
  "1465146344425-f00d5f5c8f07",
  "1516541196182-6bdb0516ed27",
  "1502082553048-f009c37129b9",
  "1497271679421-ce9c3d6a31da",
  "1480053915153-f7253503db4c",
  "1506544777-64cfbeaef565",
  "1506260408121-e353d10b87c7",
  "1540206395-68808572332f",
  "1473448912268-2022ce9509d8",
  "1528629297340-d1d466945dc5",
  "1422493757035-1e5e03946bef",
  "1469474968028-56623f02e42e",
  "1433086966358-54859d0ed716",
  "1504893524553-b8c67ce073b0",
  "1533314275038-f1e10de874e0",
  "1433838552652-f9a46b332c40",
  "1453791052107-5c843da62d97",
  "1500382017468-9049fed747ef",
  "1501854140801-50d01698950b",
  "1414609245224-afa02bfb3fda",
  "1500530855697-b586d89ba560",
  "1431794062232-2a99a5431c6c",
  "1434725039720-aaad6dd32dfe",
  "1428908728789-d2de25dbd4e2",
  "1473773508845-188df298d2d1",
  "1510766324208-1f196be0ab4a",
  "1493246507139-91e8fad9978e",
  "1518495973542-4542c06a5843",
  "1465056836041-7f43ac27dcb5",
  "1498429089531-15fe9cb97e1a",
  "1532153975070-2e9ab71f1b14",
  "1506744626753-1fa7604d4122",
  "1504958189871-0021cbae6d76",
  "1495442340801-443314480ef4",
  "1483728642387-6c3ba6c6b870",
  "1490682143684-14369e18dce8",
  "1481219084792-5eb592bf1efd",
  "1441804230588-b2ef3f2b415a",
  "1446329813274-7c9036bb9a1f",
  "1476610515159-4f81fb078f44",
  "1486915309851-b0a5c4ec2646",
  "1482938289607-e9573fc25ebd",
  "1494500764479-0c8f2919a3d4",
  "1475924156734-49c17f96cafa",
  "1483081685816-5bc77b94b005",
  "1444492417288-de04c32e87d5",
  "1508614589041-8f5b5ba92af1",
  "1503803548695-c2a7b4a5b875"
];

// Deduplicate IDs and format URL
export const NATURE_IMAGES = [...new Set(NATURE_IMAGE_IDS)].map(
  (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=80`
);

async function run() {
  console.log("Fetching all verses to fix their images...");
  const { data: verses, error } = await supabase.from("verses").select("id, img");
  if (error) {
    console.error("Error fetching verses:", error);
    return;
  }
  
  if (!verses || verses.length === 0) {
    console.log("No verses found.");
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
  
  // Actually run updates in batches of 50 to avoid connection limits
  for (let i = 0; i < promises.length; i += 50) {
     const batch = promises.slice(i, i + 50);
     await Promise.all(batch);
     console.log(`Updated max ${i + 50} verses...`);
  }
  
  console.log("All verses fixed!");
}

run();
