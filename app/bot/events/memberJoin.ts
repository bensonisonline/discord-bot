import { Events, GuildMember } from "discord.js";
import { log } from "../../log";
import notificationService from "../../services/notificationService";

export const memberJoinEvent = {
  name: Events.GuildMemberAdd,
  async execute(member: GuildMember) {
    try {
      await notificationService.handleNewMember(member.user, member.guild);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      log.error(`Member join handling failed: ${errorMessage}`);
    }
  },
};
