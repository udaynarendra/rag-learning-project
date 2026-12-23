import { db } from "../db/index.js";
import { documentChunks } from "../db/schema/document-chunks.schema.js";
import { generateEmbedding } from "./embedding.service.js";
interface ChunkInput{
    index:number;
    content:string;
}

export async function storeChunks(chunks:ChunkInput[]){
if(chunks.length===0){
    throw new Error('No chunks provided');
}

const records=[];
for(const chunk of chunks){
    const embedding=await generateEmbedding(chunk.content,'RETRIEVAL_DOCUMENT');
    records.push({
        content:chunk.content,
        chunkIndex:chunk.index,
        embedding,
        metadata:{},
    })
}
const insertedRecords=await db.insert(documentChunks).values(records).returning();
return insertedRecords;
}