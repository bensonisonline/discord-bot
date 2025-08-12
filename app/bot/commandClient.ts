import { Client, GatewayIntentBits, Events } from "discord.js";
import { config } from "../config";
import { memberJoinEvent } from "./events/memberJoin";
import { guildCreateEvent } from "./events/guildCreate";

import { registerCommands } from "../commands/registerCommands";
import { subscribeCommand } from "../commands/subscribe";
import { unsubscribeCommand } from "../commands/unsubscribe";
import { log } from "../log";

export class CommandClient extends Client {
  private commands = new Map([
    [subscribeCommand.data.name, subscribeCommand],
    [unsubscribeCommand.data.name, unsubscribeCommand],
  ]);

  constructor() {
    super({
      intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMembers],
    });
  }

  public async start() {
    this.registerEvents();
    await this.login(config.token);
    await registerCommands();
  }

  private registerEvents() {
    this.on(Events.ClientReady, () => {
      const botTag = this.user?.tag?.replace(/[\r\n]/g, ' ') || 'Unknown';
      log.info(`Logged in as ${botTag}`);
    });

    this.on(Events.GuildMemberAdd, memberJoinEvent.execute);
    this.on(Events.GuildCreate, guildCreateEvent.execute);
    this.on(Events.InteractionCreate, async (interaction) => {
      if (!interaction.isChatInputCommand()) return;

      // Validate command name against allowed commands only
      if (!this.commands.has(interaction.commandName)) return;

      const command = this.commands.get(interaction.commandName)!;

      try {
        await command.execute(interaction);
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message.replace(/[\r\n]/g, ' ') : 'Unknown error';
        log.error(`Command execution failed: error=${errorMessage}`);

        if (!interaction.replied && !interaction.deferred) {
          await interaction.reply({
            content: "There was an error executing this command!",
            ephemeral: true,
          });
        }
      }
    });
  }
}
