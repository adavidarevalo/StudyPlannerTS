# Overview

I built this Study Planner as a small TypeScript console app so I could learn the language for the CSE 310 TypeScript module. The program loads a fake list of weekly study tasks, lets me organize them with subtasks, prints the full plan to the terminal, and adds up the total hours I planned to study.

My goal was to write something real in TypeScript instead of just reading about it. I wanted to feel the difference between TypeScript and plain JavaScript, especially around classes, type checking, and async code.

[Software Demo Video](https://youtu.be/your-video-link-here)

# Development Environment

I used Visual Studio Code on macOS as my editor. I installed Node.js along with the TypeScript compiler and ts-node so I could run the code without compiling every time.

The program is written in TypeScript. It uses the Node.js standard library only, plus Jest for testing in dev dependencies. I used classes for the task and planner objects, `Promise` and `async/await` for the asynchronous functions, and `try/catch` to handle exceptions.

# Useful Websites

- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [MDN Web Docs - async / await](https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Asynchronous/Promises)
- [Node.js Documentation](https://nodejs.org/en/docs)

# Future Work

- Save and load tasks from a JSON file so they stay between runs.
- Let me check tasks off from the command line instead of a hard-coded value.
- Add more Jest tests covering edge cases like deeply nested subtasks.
