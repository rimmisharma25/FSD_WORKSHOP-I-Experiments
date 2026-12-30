# Experiment 01: Node.js Event-Driven Programming and Event Loop

**Course Outcome:** CO1 | **Knowledge Level:** K2

## Aim
To create a custom `EventEmitter` that triggers `greet` and `exit` events, simulate DOM-like event handling in Node.js using the built-in `events` module, and visualize the Node.js event loop using `setTimeout()`, `setImmediate()`, and `process.nextTick()`.

## Files
- `event-demo.js` — Main program demonstrating `EventEmitter` and event loop phases.
- `package.json` — Project metadata and start script.

## Steps to Run
```cmd
cd Experiment-01-Event-Loop
node event-demo.js
```

## Output
See [`../output/Experiment-01.png`](../output/Experiment-01.png).

## Result
Custom `greet`, `exit`, and DOM-like `click` events were registered and emitted successfully. Synchronous statements executed first, followed by the `process.nextTick()` microtask, and then the `setTimeout(0)` and `setImmediate()` callbacks. Note that the relative order of `setTimeout(0)` and `setImmediate()` from the main module is not strictly guaranteed.
