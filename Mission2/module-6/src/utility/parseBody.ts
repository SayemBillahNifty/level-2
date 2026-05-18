import { IncomingMessage } from 'http'
export const parseBody = (req: IncomingMessage): Promise<any> => {
    return new Promise((resolve, reject) => {
        let body = ""
        req.on('data', (chunk) => {
            body += chunk;
        })
        req.on('end', () => {
            try {
                // Request body is a raw string; JSON.parse turns that JSON text into a JS object for the handler.
                resolve(JSON.parse(body))
            } catch (error) {
                reject(error)
            }
        })
    })
}