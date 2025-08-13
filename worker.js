// This runs in a separate thread
onmessage = function (event) {
  console.log("Worker received:", event.data);
  postMessage("Hello Main Thread!");
};
