import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";
dotenv.config();

const supabase = createClient(
  process.env.VITE_SUPABASE_URL as string,
  process.env.VITE_SUPABASE_ANON_KEY as string
);

const run = async () => {
  console.log("Fetching verses...");
  const { data, error } = await supabase.from("verses").select("id");
  if (error) {
    console.error("Error fetching", error);
    return;
  }
  
  if (data && data.length > 0) {
    console.log(`Deleting ${data.length} verses...`);
    const ids = data.map((v) => v.id);
    const { error: delError } = await supabase.from("verses").delete().in("id", ids);
    if (delError) {
      console.error("Error deleting", delError);
    } else {
      console.log("Deleted all verses.");
    }
  } else {
    console.log("No verses to delete.");
  }
};

run();
