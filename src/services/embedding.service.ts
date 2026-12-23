import { ai } from "../config/gemini.js";

const EMBEDDING_MODEL = "gemini-embedding-2";
const EMBEDDING_DIMENSIONS = 768;

type EmbeddingTask = "RETRIEVAL_DOCUMENT" | "RETRIEVAL_QUERY";

export async function generateEmbedding(
  text: string,
  taskType: EmbeddingTask,
): Promise<number[]> {
  const cleanText = text.trim();

  if (!cleanText) {
    throw new Error("text cannot be empty");
  }

  const response = await ai.models.embedContent({
    model: EMBEDDING_MODEL,
    contents: cleanText,
    config: {
      taskType,
      outputDimensionality: EMBEDDING_DIMENSIONS,
    },
  });

  const embedding = response.embeddings?.[0]?.values;
  if (!embedding) {
    throw new Error("Gemini failed to generate embeddings");
  }

  if (embedding.length !== EMBEDDING_DIMENSIONS) {
    throw new Error(
      `Expected ${EMBEDDING_DIMENSIONS} dimensions,received ${embedding.length}`,
    );
  }
  if (!embedding.every(Number.isFinite)) {
    throw new Error("Embedding contains invalid numbers");
  }
  return embedding;
}
