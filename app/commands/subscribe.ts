import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { UserService } from "../services/UserService";
import { log } from "../log";

const userService = new UserService();

export const subscribeCommand = {
  data: new SlashCommandBuilder()
    .setName("subscribe")
    .setDescription("Receive DM notifications when new users join this server"),
  async execute(interaction: ChatInputCommandInteraction) {
    if (!interaction.guildId || !interaction.user) return;

    try {
      await userService.subscribeUser(
        interaction.user.id,
        interaction.user.username,
        interaction.guildId
      );

      await interaction.reply({
        content: "✅ You will now receive DM notifications for new members!",
        ephemeral: true,
      });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      log.error(`Subscription failed: ${errorMessage}`);
      await interaction.reply({
        content: "❌ Failed to subscribe. Please try again later.",
        ephemeral: true,
      });
      return;
    }

    try {
      await interaction.user.send({
        content: "🔔 You've enabled new member notifications!",
        embeds: [
          {
            description: `You'll receive DMs when new users join **${interaction.guild?.name}**`,
          },
        ],
      });
    } catch (error) {
      try {
        await interaction.followUp({
          content:
            "⚠️ I couldn't send you a DM. Please check your privacy settings!",
          ephemeral: true,
        });
      } catch {
        // Ignore followUp errors
      }
      const errorMessage = error instanceof Error ? error.message : String(error);
      log.error(`Failed to send DM: ${errorMessage}`);
    }
  },
};
