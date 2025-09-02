import { currentUser, clerkClient } from "@clerk/nextjs/server";
import { db } from "./prisma";

export const checkUser = async () => {
  const user = await currentUser();

  if (!user) {
    return null;
  }

  try {
    // First try to find by Clerk user id
    const loggedInUser = await db.user.findUnique({
      where: {
        clerkUserId: user.id,
      },
    });

    if (loggedInUser) {
      // Ensure Clerk public metadata reflects DB role
      try {
        await clerkClient.users.updateUser(user.id, {
          publicMetadata: { role: loggedInUser.role || "USER" },
        });
      } catch (e) {
        // ignore metadata sync failures
      }
      return loggedInUser;
    }

    // If not found by Clerk id, try to reconcile by email to avoid duplicates
    const email = user?.emailAddresses?.[0]?.emailAddress?.toLowerCase();
    const name = [user.firstName, user.lastName].filter(Boolean).join(" ") || null;

    if (email) {
      const existingByEmail = await db.user.findUnique({
        where: { email },
      });

      if (existingByEmail) {
        // Update existing record to attach Clerk id and refresh profile fields
        const updated = await db.user.update({
          where: { id: existingByEmail.id },
          data: {
            clerkUserId: user.id,
            name,
            imageUrl: user.imageUrl || existingByEmail.imageUrl || null,
          },
        });
        try {
          await clerkClient.users.updateUser(user.id, {
            publicMetadata: { role: updated.role || "USER" },
          });
        } catch (e) {}
        return updated;
      }
    }

    // Create a brand new user
    const newUser = await db.user.create({
      data: {
        clerkUserId: user.id,
        name,
        imageUrl: user.imageUrl,
        email,
      },
    });
    try {
      await clerkClient.users.updateUser(user.id, {
        publicMetadata: { role: newUser.role || "USER" },
      });
    } catch (e) {}
    return newUser;
  } catch (error) {
    console.log(error.message);
  }
};
