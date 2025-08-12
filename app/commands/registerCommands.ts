import { REST, Routes } from "discord.js";
import { config } from "../config";
import { statusCommand } from "./status";

const commands = [
  statusCommand.data.toJSON(),
];

export async function registerCommands() {
  const rest = new REST({ version: "10" }).setToken(config.token);
  try {
    await rest.put(Routes.applicationCommands(config.clientId), {
      body: commands,
    });
    console.log("Successfully registered slash commands");
  } catch (error) {
    console.error("Failed to register commands:", error);
  }
}
