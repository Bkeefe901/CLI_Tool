#!/usr/bin/env node
import createLogger from '../src/logger.mjs';
import arg from 'arg';
import chalk from 'chalk';
import getConfig from '../src/config/config-mgr.mjs';
import start from '../src/commands/start.mjs';

const logger = createLogger('bin')



try {
  const args = arg({
  	'--start': Boolean,
  	'--build': Boolean,
  });

  logger.debug('Received args', args);


  if (args['--start']) {
	const config = getConfig();
	start(config);
	} 
	
}catch (error) {
	logger.warning(error.message);
	console.log();
	usage();
}

function usage() {
	console.log(`${chalk.whiteBright('tool [CMD]')}
	${chalk.greenBright('--start')}\t\tStarts the app
	${chalk.greenBright('--build')}\t\tBuilds the app`);
}
