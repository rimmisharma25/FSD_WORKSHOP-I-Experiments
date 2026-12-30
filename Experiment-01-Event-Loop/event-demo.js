// Experiment 1: Node.js Event-Driven Programming and Event Loop
const EventEmitter = require("events");

// 1. Custom EventEmitter for greet and exit events
const appEmitter = new EventEmitter();

appEmitter.on("greet", (name) => {
  console.log(`Hello, ${name}!`);
});

appEmitter.on("exit", (code) => {
  console.log(`Exit event received with code ${code}.`);
});

appEmitter.emit("greet", "Rimjhim");
appEmitter.emit("exit", 0);

// 2. Simulate DOM-like event handling with multiple click listeners
const button = new EventEmitter();

button.on("click", () => {
  console.log("Listener 1: button clicked");
});

button.on("click", () => {
  console.log("Listener 2: update interface");
});

button.emit("click");

// 3. Visualize the Node.js Event Loop
console.log("1. Synchronous start");

setTimeout(() => {
  console.log("3. setTimeout callback");
}, 0);

setImmediate(() => {
  console.log("4. setImmediate callback");
});

process.nextTick(() => {
  console.log("2. process.nextTick callback");
});

console.log("5. Synchronous end");
