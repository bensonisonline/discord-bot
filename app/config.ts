import { config as dotenvConfig } from "dotenv";
dotenvConfig();

export interface BotConfig {
  token: string;
  clientId: string;
  logChannelId: string;
  ownerId: string;
}

export const config: BotConfig = {
  token: process.env.DISCORD_BOT_TOKEN || "",
  clientId: process.env.DISCORD_CLIENT_ID || "",
  logChannelId: process.env.LOG_CHANNEL_ID || "",
  ownerId: process.env.OWNER_ID || "",
};
