import "dotenv/config";
import { CommandClient } from "./bot/commandClient";
import { log } from "./log";

const client = new CommandClient();
(async () => {
  try {
    await client.start();
    log.info("Bot started successfully!");
  } catch (error) {
    const errorMessage = error instanceof Error ? error.stack || error.message : String(error);
    log.error(`Error starting the bot: ${errorMessage}`);
    process.exit(1);
  }
})();
