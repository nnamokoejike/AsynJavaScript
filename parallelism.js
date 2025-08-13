// Parallelism refers to executing multiple tasks simultaneously, 
// typically using multiple threads or processes. 
// JavaScript doesn’t support true parallelism natively in the main thread, 
// but Web Workers and Worker Threads (in Node.js) allow parallel execution.



// Create a new worker
const worker = new Worker("worker.js");

worker.onmessage = function (event) {
  console.log("Received from worker:", event.data);
};

worker.postMessage("Hello Worker!");
