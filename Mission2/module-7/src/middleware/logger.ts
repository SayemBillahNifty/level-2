import type { Request, Response, NextFunction } from "express";
import fs from 'fs'


const logger = (req: Request, res: Response, next: NextFunction) => {
    const log = `\n${Date.now()}\n`;
    fs.appendFile('logger.txt', log, (err: any) => { })
    next()
}

export default logger;