import { ServerResponse } from 'http'

export const sendResponse(res: ServerResponse, success: Boolean, message: string, data?: any, statusCode: number){
    const response = {
        success,
        message,
        data,
        statusCode
    }
    res.writeHead(statusCode, { "content-type": "application/json" })
    res.end(JSON.stringify(response))
}