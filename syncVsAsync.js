// // Synchronous code: blocks the execution
// console.log("Start");

// function syncTask() {
//   for (let i = 0; i < 3; i++) {
//     console.log(`Processing sync task ${i}`);
//   }
// }

// syncTask();
// console.log("End");



// Asynchronous code: allows multitasking
console.log("Start");

function asyncTask() {
  setTimeout(() => {
    console.log("Processing async task");
  }, 1000); // Executes after 1 second
}

asyncTask();
console.log("End");



