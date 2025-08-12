import { Events, Guild } from "discord.js";
import { log } from "../../log";

export const guildCreateEvent = {
  name: Events.GuildCreate,
  async execute(guild: Guild) {
    const sanitizedGuildName = guild.name.replace(/[\r\n]/g, ' ');
    log.info(`Joined new guild: ${sanitizedGuildName}`);
  },
};
