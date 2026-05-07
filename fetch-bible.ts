import fs from "fs";

async function fetchBible() {
  try {
    console.log("Fetching Korean Bible JSON...");
    const res = await fetch("https://raw.githubusercontent.com/skyepodium/korean-bible-json/master/json/krv.json");
    console.log(res.status);
    if (res.ok) {
        const text = await res.text();
        console.log("Fetched bytes:", text.length);
    }
  } catch(e) {
    console.error(e);
  }
}
fetchBible();
