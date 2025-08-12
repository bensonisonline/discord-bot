import { SlashCommandBuilder, ChatInputCommandInteraction } from 'discord.js';
import { UserService } from '../services/UserService';

const userService = new UserService();

export const unsubscribeCommand = {
  data: new SlashCommandBuilder()
    .setName('unsubscribe')
    .setDescription('Stop receiving DM notifications for this server'),
  async execute(interaction: ChatInputCommandInteraction) {
    if (!interaction.guildId || !interaction.user) return;

    try {
      await userService.unsubscribeUser(interaction.user.id, interaction.guildId);
      
      await interaction.reply({
        content: '✅ You will no longer receive DM notifications for new members.',
        ephemeral: true
      });
    } catch (error) {
      await interaction.reply({
        content: '❌ Failed to unsubscribe. Please try again later.',
        ephemeral: true
      });
    }
  }
};