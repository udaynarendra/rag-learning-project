import { chunkText } from "./chunking.service.js";
const document = `
Node.js is a JavaScript runtime built on Chrome's V8 engine.
It allows developers to execute JavaScript outside the browser.

Node.js uses an event-driven, non-blocking I/O model.
This makes it efficient for building scalable backend applications.

Express.js is a popular web framework built on Node.js.
It simplifies creating REST APIs and backend applications.
`;

const chunks=chunkText(document,{maxChunkSize:150,
    chunkOverlap:30
});

console.log('Total chunks: ',chunks.length);
for (const chunk of chunks) {
  console.log("\n-------------------------");

  console.log("Chunk index:", chunk.index);
  console.log("Character count:", chunk.characterCount);
  console.log("Content:", chunk.content);

  if (chunk.characterCount > 150) {
    throw new Error("Chunk size exceeded!");
  }
}
// 7WQy4GigvLXFy8OZ