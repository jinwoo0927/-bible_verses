const run = async () => {
  try {
    const res = await fetch('http://localhost:3000/api/seed-verses', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ batchSize: 2, startOrder: 1 })
    });
    console.log(res.status);
    console.log(await res.text());
  } catch (e) {
    console.error(e);
  }
};
run();
