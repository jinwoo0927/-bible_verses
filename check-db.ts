import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";
dotenv.config();

const supabase = createClient(
  process.env.VITE_SUPABASE_URL as string,
  process.env.VITE_SUPABASE_ANON_KEY as string
);

async function check() {
  const { count, error } = await supabase.from('verses').select('*', { count: 'exact', head: true });
  console.log("Count:", count);
}
check();
