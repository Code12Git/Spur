import pino from 'pino';
import fromEnv from './fromEnv';

const LOG_LEVEL = fromEnv('LOG_LEVEL') ?? 'info';
const NODE_ENV = fromEnv('NODE_ENV') ?? 'development';

const logger = pino({
  level: LOG_LEVEL,
  timestamp: pino.stdTimeFunctions.isoTime,

  ...(NODE_ENV === 'development' && {
    transport: {
      target: 'pino-pretty',
      options: {
        colorize: true,
        levelFirst: true,
        ignore: 'pid,hostname',
      },
    },
  }),
});

export default logger;
