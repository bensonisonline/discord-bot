import { db } from "../db/client";
import { user, userSubscription } from "../db/schema";
import { and, eq } from "drizzle-orm";

export class UserService {
  async registerUser(userId: string, username: string) {
    await db.insert(user).values({ id: userId, username }).onConflictDoUpdate({
      target: user.id,
      set: { username },
    });
  }

  async subscribeUser(userId: string, username: string, guildId: string) {
    await this.registerUser(userId, username);
    await db
      .insert(userSubscription)
      .values({ userId, guildId })
      .onConflictDoUpdate({
        target: [userSubscription.userId, userSubscription.guildId],
        set: { isActive: true },
      });
  }

  async unsubscribeUser(userId: string, guildId: string) {
    await db
      .update(userSubscription)
      .set({ isActive: false })
      .where(
        and(
          eq(userSubscription.userId, userId),
          eq(userSubscription.guildId, guildId)
        )
      );
  }

  async getSubscribedUsers(guildId: string) {
    return db.query.userSubscription.findMany({
      where: and(
        eq(userSubscription.guildId, guildId),
        eq(userSubscription.isActive, true)
      ),
      with: {
        user: true,
      },
    });
  }
}
