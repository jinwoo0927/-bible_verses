import { supabase } from "../lib/supabase";

export async function generateAndSeedVerses(batchSize: number = 10, startOrder: number = 1) {
  console.log(`🚀 Starting generation via Server API: batch=${batchSize}, start=${startOrder}`);
  
  try {
    const response = await fetch('/api/seed-verses', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ batchSize, startOrder })
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'AI Seeding failed');
    }

    const data = await response.json();
    return data.count;
  } catch (error) {
    console.error("Gemini Seeding Error:", error);
    throw error;
  }
}
