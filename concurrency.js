// Concurrency means dealing with multiple tasks at once, 
// but not necessarily executing them simultaneously. 
// JavaScript uses an event loop to manage concurrency — 
// it queues tasks and executes them one by one when the call stack is free.

console.log("1: Start");

setTimeout(() => {
  console.log("2: Timeout finished");
}, 0); // Even with 0ms, it's asynchronous

console.log("3: End");
