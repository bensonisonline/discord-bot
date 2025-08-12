import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { config } from "../config";

export const statusCommand = {
  data: new SlashCommandBuilder()
    .setName("status")
    .setDescription("Check bot status (owner only)"),
  async execute(interaction: ChatInputCommandInteraction) {
    if (interaction.user.id !== config.ownerId) {
      await interaction.reply({
        content: "❌ This bot is for personal use only.",
        ephemeral: true,
      });
      return;
    }

    const guilds = interaction.client.guilds.cache.size;
    const uptime = process.uptime();
    const hours = Math.floor(uptime / 3600);
    const minutes = Math.floor((uptime % 3600) / 60);

    await interaction.reply({
      embeds: [
        {
          title: "🤖 Bot Status",
          fields: [
            { name: "Servers", value: guilds.toString(), inline: true },
            { name: "Uptime", value: `${hours}h ${minutes}m`, inline: true },
            {
              name: "Log Channel",
              value: config.logChannelId ? "✅ Configured" : "❌ Not set",
              inline: true,
            },
          ],
          color: 0x00ff00,
        },
      ],
      ephemeral: true,
    });
  },
};
