import { cosineDistance,desc,gt,sql } from "drizzle-orm";
import { db } from "../db/index.js";
import { documentChunks } from "../db/schema/document-chunks.schema.js";
import { generateEmbedding } from "./embedding.service.js";

export async function searchSimilarChunks(query:string,limit=3){
    const cleanQuery=query.trim();
    if(!cleanQuery){
        throw new Error('search query cannot be empty');
    }
    const queryEmbedding=await generateEmbedding(cleanQuery,'RETRIEVAL_QUERY');

    const similarity=sql<number>`1-(${cosineDistance(documentChunks.embedding,queryEmbedding)})`;

    const result=await db.select({
        id:documentChunks.id,
        content:documentChunks.content,
        chunkIndex:documentChunks.chunkIndex,
        similarity,
    }).from(documentChunks)
    .orderBy(desc(similarity))
    .limit(limit);
    return result;
}