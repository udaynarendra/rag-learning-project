import {Request,Response} from 'express';

export const healthCheck=async(req:Request,res:Response):Promise<void>=>{
res.status(200).json({
    success:true,
    message:'RAG learning server is running'
})
}