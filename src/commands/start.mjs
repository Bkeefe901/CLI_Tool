import createLogger from '../logger.mjs';
const logger = createLogger('commands:start');

export default function start(config) {
    logger.highlight(' Starting the app ');
    logger.debug('Received configuration', config);
}