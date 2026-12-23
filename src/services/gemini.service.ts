import { ai } from "../config/gemini.js";
export const askGemini=async(question:string):Promise<string>=>{
    const interaction=await ai.interactions.create({
        model:"gemini-3.5-flash-lite",
        input:question,
    })
    const answer=interaction.output_text;
    if(!answer){
        throw new Error('Gemini returned an empty response');
    }
    return answer;
}