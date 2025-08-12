import { User, Guild, TextChannel } from "discord.js";
import { config } from "../config";
import { log } from "../log";

class NotificationService {
  async handleNewMember(newUser: User, guild: Guild) {
    try {
      if (!config.logChannelId) {
        log.error("LOG_CHANNEL_ID not configured");
        return;
      }

      const logChannel = await guild.client.channels.fetch(config.logChannelId) as TextChannel;
      if (!logChannel) {
        log.error(`Log channel ${config.logChannelId} not found`);
        return;
      }

      const message = this.createNotificationMessage(newUser, guild.name, new Date());
      await logChannel.send(message);
      
      log.info(`Logged new member ${newUser.tag} from ${guild.name}`);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      log.error(`Failed to log new member: ${errorMessage}`);
    }
  }

  private createNotificationMessage(
    user: User,
    guildName: string,
    timestamp: Date
  ) {
    return {
      embeds: [
        {
          color: 0x00ff00,
          title: `🎉 New member joined ${guildName}`,
          description: `**${user.tag}** has joined the server`,
          thumbnail: { url: user.displayAvatarURL() },
          fields: [
            {
              name: "Account Created",
              value: user.createdAt.toLocaleDateString(),
            },
            { name: "User ID", value: user.id },
          ],
          timestamp: timestamp.toISOString(),
        },
      ],
    };
  }
}

const notificationService = new NotificationService();
export default notificationService 
