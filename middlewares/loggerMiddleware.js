import winston from "winston";


const logger = winston.createLogger({
    level:'info',
    format:winston.format.json(),
    transports:[
        new winston.transports.File({filename:'log.txt'})
    ],

});


const loggerMidddleware = (req,res,next)=>{
    const logData = `request URL: ${req.url} body: ${JSON.stringify(req.body)}`;
    logger.info(logData);
    next();
}

export default loggerMidddleware;