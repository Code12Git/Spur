import * as responseManager  from "../services/responseManager"
import * as chatManager from "../services/chatManager"
import { Request, Response } from "express"

const chat = async(request:Request,response:Response) => {
    try{
        const result = await chatManager.sendChat(request.body)
        return responseManager.sendSuccessResponse(response,result,'Chat Created Successfully!')
    }catch(err){
        return responseManager.sendErrorResponse(response,err as Error)
    }
}

export { chat };