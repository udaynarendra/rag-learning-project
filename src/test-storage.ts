import { storeChunks } from "./services/embedding-storage.service.js";
async function main() {
  try {
    const chunks = [
      {
        index: 0,
        content: "Node.js is a JavaScript runtime built on Chrome's V8 engine.",
      },
      {
        index: 1,
        content: "PostgreSQL is a relational database management system.",
      },
      {
        index: 2,
        content: "RAG combines information retrieval with language models.",
      },
    ];

    const result = await storeChunks(chunks);

    console.log("Chunks stored successfully!");
    console.log(result);
  } catch (error) {
    console.error("Storage failed:", error);
  }
}

main();