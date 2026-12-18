import 'dotenv/config';
import { capitalize, InstallGlobalCommands } from './utils.js';



const START_COUNTING = {
  name: 'Start Counting',
  description: 'Start spamming channel with ascending numbers every 5 seconds.',
  type: 1,
  integration_types: [0, 1],
  contexts: [0, 1, 2],
};

const ALL_COMMANDS = [START_COUNTING];

InstallGlobalCommands(process.env.APP_ID, ALL_COMMANDS);
