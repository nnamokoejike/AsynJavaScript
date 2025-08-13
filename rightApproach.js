// Concurrency: Fetching data without blocking UI
fetch("https://api.example.com/data")
  .then(response => response.json())
  .then(data => console.log("Fetched data:", data));

// Parallelism: Offloading heavy computation
const worker = new Worker("heavyComputation.js");
worker.postMessage({ start: 1, end: 1000000 });
