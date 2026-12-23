import { askGemini } from "../services/gemini.service.js";
import { Request,Response } from "express";

export const askQuestion=async(req:Request,res:Response):Promise<void>=>{
    const question:unknown=req.body.question;

    if(typeof question != 'string' || !question.trim()){
        res.status(400).json({
            message:'Question is required'
        })
        return;
    }
    const answer =await askGemini(question.trim());
    res.status(200).json({
        success:true,
        data:{
            question,
            answer,
        }
    })
}