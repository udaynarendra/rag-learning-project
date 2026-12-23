
import { db } from "./index.js";
import { documentChunks } from "./schema/document-chunks.schema.js";
async function testConnection() {
    try{
        const result=await db.select().from(documentChunks).limit(5);
        console.log('Database connected successfully');
        console.log('Existing chunks: ',result);

    }catch(error){
        console.error('Database connection failed: ',error);
    }
    
}
testConnection();