import { searchSimilarChunks } from "./services/search.service.js";
async function main() {
    try{
        const results=await searchSimilarChunks("How can JavaScript run outside a browser?",3);
      console.log('search results');
      for(const result of results){
        console.log('--------------------');
        console.log('Content: ',result.content);
        console.log('Similarity: ',result.similarity);
      }
    }catch(error){
        console.error('search failed: ',error);
    }
    process.exit(1);
}
main();