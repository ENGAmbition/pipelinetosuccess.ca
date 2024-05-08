import { PrismaClient } from "@prisma/client";
import { User } from "next-auth";
import { v4 as uuidv4 } from "uuid";
import { Announcement } from "@prisma/client";
import { userConfig } from "./config";

export class Prisma extends PrismaClient {
  constructor() {
    super();
    this.$connect();
  }

  /**
   * Get a table
   * @param table The table to get
   * @returns The table
   */
  public static readonly getTable = (table: string) => {
    const global = globalThis as any;
    return global.prisma[table];
  };

  /**
   * Finds many rows in a table
   * @param table The table to find in
   * @param opts The find options
   * @returns The rows found
   */
  public static readonly findMany = async <T>(
    table: string,
    opts: any,
  ): Promise<T[]> => {
    try {
      const tableRef: any = Prisma.getTable(table);

      return (await tableRef.findMany(opts)) as T[];
    } catch {
      return [];
    }
  };

  /**
   * Finds a row in a table
   * @param table The table to find in
   * @param opts The find options
   * @returns The row found, or null if it doesn't exist
   */
  public static readonly findOne = async <T>(
    table: string,
    opts: any,
  ): Promise<T | null> => {
    try {
      const tableRef: any = Prisma.getTable(table);

      return (await tableRef.findFirst(opts)) as T | null;
    } catch {
      return null;
    }
  };

  /**
   * Creates a row in a table
   * @param table The table to create in
   * @param opts The creation options
   * @returns The created row
   */
  public static readonly create = async <T>(
    table: string,
    opts: any,
  ): Promise<T | null> => {
    try {
      const tableRef: any = Prisma.getTable(table);

      return (await tableRef.create(opts)) as T;
    } catch {
      return null;
    }
  };

  /**
   * Updates a row in a table
   * @param table The table to update
   * @param where The where clause to update
   * @param data The data to update
   * @returns The updated row
   */
  public static readonly update = async <T>(
    table: string,
    data: any,
  ): Promise<T | null> => {
    try {
      const tableRef: any = Prisma.getTable(table);

      return (await tableRef.update(data)) as T;
    } catch (e) {
      console.error(e);

      return null;
    }
  };

  /**
   * Deletes a row from a table
   *
   * @param table The table to delete from
   * @param opts The delete options
   * @returns The deleted row
   */
  public static readonly delete = async <T>(
    table: string,
    opts: any,
  ): Promise<T | null> => {
    try {
      const tableRef: any = Prisma.getTable(table);

      return (await tableRef.delete(opts)) as T;
    } catch {
      return null;
    }
  };

  /**
   * Get all users
   *
   * @returns The users
   */
  public static readonly getAllUsersSecure = async (): Promise<User[]> => {
    return await Prisma.findMany("user", {
      select: {
        id: true,
        email: true,
        permissions: true,
        createdBy: true,
        createdAt: true,
        updatedAt: true,
      },
    });
  };

  /**
   * Delete a user by their id
   *
   * @param id The user's id
   * @returns The deleted user
   */
  public static readonly deleteUser = async (
    id: string,
  ): Promise<User | null> => {
    return await Prisma.delete("user", {
      where: { id },
    });
  };

  /**
   * Get an users permissions by their id
   *
   * @param id The user's id
   * @returns The user's data
   */
  public static readonly getUserPermissionsById = async (
    id: string,
  ): Promise<User | null> => {
    return await Prisma.findOne("user", {
      where: { id },
      select: {
        permissions: true,
      },
    });
  };

  /**
   * Update an user's permissions
   *
   * @param id The user's id
   * @param permissions The user's new permissions
   */
  public static readonly updateUserPermissions = async (
    id: string,
    permissions: string[],
  ): Promise<User | null> => {
    return await Prisma.update("user", {
      where: { id },
      data: { permissions },
    });
  };

  /**
   * Fetch a user by their email (unsecure, used for next-auth credentials provider)
   *
   * @param email The user's email
   * @returns The user's data
   */
  public static readonly getUserByEmailUnsecure = async (
    email: string,
  ): Promise<User | null> => {
    return await Prisma.findOne("user", {
      where: { email },
    });
  };

  /**
   * Activate a user account
   *
   * @param data The activation data
   * @returns The activated user
   */
  public static readonly activateUserAccount = async (data: {
    email: string;
    newPassword: string;
  }): Promise<User | null> => {
    return await Prisma.update("user", {
      where: { email: data.email },
      data: { permissions: ["admin"], password: data.newPassword },
    });
  };

  /**
   * Add a new user
   *
   * @param email The user's email
   * @returns The created user
   */
  public static readonly createUser = async (data: {
    email: string;
    createdBy: string;
  }): Promise<{ tempPassword: string; data: User | null }> => {
    const generatedPassword = uuidv4();

    // bcrypt the password
    const hashedPassword = await userConfig.passwordHashFunction(
      generatedPassword,
      userConfig.passwordSaltRounds,
    );

    const createdUser = await Prisma.create("user", {
      data: {
        email: data.email,
        createdBy: data.createdBy,
        password: hashedPassword,
      },
    });

    return {
      tempPassword: generatedPassword,
      data: createdUser as User | null,
    };
  };

  /**
   * Get a user by their secret
   *
   * @param secret The user's secret
   * @returns The user's data
   */
  public static readonly getUserBySecret = async (
    secret: string,
  ): Promise<User | null> => {
    return await Prisma.findOne("user", {
      where: { secret },
      select: {
        email: true,
        permissions: true,
      },
    });
  };

  /**
   * Get all announcements
   *
   * @returns The announcements
   */
  public static readonly getAnnouncements = async (): Promise<
    Announcement[]
  > => {
    return await Prisma.findMany("announcement", {});
  };

  /**
   * Get an announcement by its id
   *
   * @param id The announcement's id
   * @returns The announcement
   */
  public static readonly getAnnouncementById = async (
    id: string,
  ): Promise<Announcement | null> => {
    return await Prisma.findOne("announcement", {
      where: { id },
    });
  };

  /**
   * Create an announcement
   *
   * @param title The announcement's title
   * @param content The announcement's content
   * @returns The created announcement
   */
  public static readonly createAnnouncement = async (data: {
    title: string;
    content: string;
    author: string;
    id: string;
  }): Promise<Announcement | null> => {
    return await Prisma.create("announcement", {
      data,
    });
  };

  /**
   * Update an announcement
   *
   * @param id The announcement's id
   * @param data The announcement's new data
   * @returns The updated announcement
   */
  public static readonly updateAnnouncement = async (data: {
    id: string;
    title: string;
    content: string;
  }): Promise<Announcement | null> => {
    return await Prisma.update("announcement", {
      where: { id: data.id },
      data: {
        title: data.title,
        content: data.content,
      },
    });
  };

  /**
   * Delete an announcement
   *
   * @param id The announcement's id
   * @returns The deleted announcement
   */
  public static readonly deleteAnnouncement = async (
    id: string,
  ): Promise<Announcement | null> => {
    return await Prisma.delete("announcement", {
      where: { id },
    });
  };
}

// create a global prisma instance
const global = globalThis as any;
if (!global.prisma) {
  global.prisma = new Prisma();
}
