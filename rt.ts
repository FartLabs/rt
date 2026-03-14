/* eslint-disable */
// @ts-nocheck
import { PrismaClient } from '@prisma/client';
import { logger } from './logger';

const prisma = new PrismaClient();

interface User {
  id: number;
  name: string;
  email: string;
}

interface CreateUserInput {
  name: string;
  email: string;
}

interface CreateUserOutput {
  user: User;
}

async function createUser(input: CreateUserInput): Promise<CreateUserOutput> {
  try {
    if (!input.name || !input.email) {
      throw new Error('Name and email are required');
    }

    const user = await prisma.user.create({
      data: {
        name: input.name,
        email: input.email,
      },
    });

    logger.info(`User created: ${user.id}`);
    return { user };
  } catch (error) {
    logger.error(`Error creating user: ${error.message}`);
    throw error;
  }
}

interface GetUserInput {
  id: number;
}

interface GetUserOutput {
  user: User | null;
}

async function getUser(input: GetUserInput): Promise<GetUserOutput> {
  try {
    if (!input.id) {
      throw new Error('User ID is required');
    }

    const user = await prisma.user.findUnique({
      where: {
        id: input.id,
      },
    });

    logger.info(`User retrieved: ${user?.id}`);
    return { user };
  } catch (error) {
    logger.error(`Error retrieving user: ${error.message}`);
    throw error;
  }
}

export { createUser, getUser };