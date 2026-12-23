
export interface Chunk {
  index: number;
  content: string;
  characterCount: number;
}

interface ChunkOptions {
  maxChunkSize?: number;
  chunkOverlap?: number;
}

const DEFAULT_MAX_CHUNK_SIZE = 3000;
const DEFAULT_CHUNK_OVERLAP = 300;

/**
 * Splits oversized paragraphs into sentences.
 * If a sentence is still too large, splits it by words.
 */
function splitLargeParagraph(
  paragraph: string,
  maxChunkSize: number
): string[] {
  const sentences =
    paragraph.match(/[^.!?]+[.!?]+|[^.!?]+$/g) ?? [paragraph];

  const result: string[] = [];

  for (const sentence of sentences) {
    const cleanSentence = sentence.trim();

    if (!cleanSentence) continue;

    if (cleanSentence.length <= maxChunkSize) {
      result.push(cleanSentence);
      continue;
    }

    // Sentence is too large: split by words.
    let current = "";

    for (const word of cleanSentence.split(/\s+/)) {
      if (word.length > maxChunkSize) {
        if (current) {
          result.push(current);
          current = "";
        }

        // Handle unusually long words or unbroken strings.
        for (let i = 0; i < word.length; i += maxChunkSize) {
          result.push(word.slice(i, i + maxChunkSize));
        }

        continue;
      }

      const candidate = current
        ? `${current} ${word}`
        : word;

      if (candidate.length > maxChunkSize) {
        result.push(current);
        current = word;
      } else {
        current = candidate;
      }
    }

    if (current) {
      result.push(current);
    }
  }

  return result;
}

/**
 * Returns the last words from a chunk for overlap.
 */
function getOverlap(
  text: string,
  overlapSize: number
): string {
  if (overlapSize <= 0) return "";

  const words = text.split(/\s+/);
  const selected: string[] = [];

  let length = 0;

  for (let i = words.length - 1; i >= 0; i--) {
    const word = words[i];

    const nextLength =
      length + word.length + (selected.length ? 1 : 0);

    if (nextLength > overlapSize) break;

    selected.unshift(word);
    length = nextLength;
  }

  return selected.join(" ");
}

/**
 * Splits extracted document text into overlapping chunks.
 */
export function chunkText(
  text: string,
  options: ChunkOptions = {}
): Chunk[] {
  const maxChunkSize =
    options.maxChunkSize ?? DEFAULT_MAX_CHUNK_SIZE;

  const chunkOverlap =
    options.chunkOverlap ?? DEFAULT_CHUNK_OVERLAP;

  // Validate configuration.
  if (!Number.isInteger(maxChunkSize) || maxChunkSize <= 0) {
    throw new Error("maxChunkSize must be a positive integer");
  }

  if (
    !Number.isInteger(chunkOverlap) ||
    chunkOverlap < 0 ||
    chunkOverlap >= maxChunkSize
  ) {
    throw new Error(
      "chunkOverlap must be >= 0 and smaller than maxChunkSize"
    );
  }

  // Normalize extracted document text.
  const normalizedText = text
    .replace(/\r\n?/g, "\n")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  if (!normalizedText) {
    throw new Error("Document text cannot be empty");
  }

  // Step 1: Split by paragraphs.
  const paragraphs = normalizedText
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  // Step 2: Split oversized paragraphs.
  const units = paragraphs.flatMap((paragraph) =>
    paragraph.length > maxChunkSize
      ? splitLargeParagraph(paragraph, maxChunkSize)
      : [paragraph]
  );

  // Step 3: Merge units into chunks with overlap.
  const contents: string[] = [];
  let current = "";

  for (const unit of units) {
    const candidate = current
      ? `${current}\n\n${unit}`
      : unit;

    if (candidate.length <= maxChunkSize) {
      current = candidate;
      continue;
    }

    if (current) {
      contents.push(current);
    }

    // Preserve context from the previous chunk.
    const overlap = getOverlap(current, chunkOverlap);

    // Never allow overlap to make the next chunk oversized.
    const availableOverlap = Math.max(
      0,
      maxChunkSize - unit.length - 1
    );

    const safeOverlap = getOverlap(
      overlap,
      availableOverlap
    );

    current = safeOverlap
      ? `${safeOverlap} ${unit}`
      : unit;
  }

  if (current) {
    contents.push(current);
  }

  // Step 4: Return structured chunks.
  return contents.map((content, index) => ({
    index,
    content,
    characterCount: content.length,
  }));
}
