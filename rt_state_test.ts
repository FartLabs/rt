/* eslint-disable */
// @ts-nocheck
import { PrismaClient } from '@prisma/client';
import { createState, updateState, deleteState } from './rt_state';

const prisma = new PrismaClient();

describe('State Management Functions', () => {
  beforeAll(async () => {
    await prisma.$connect();
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  describe('createState', () => {
    it('should create a new state', async () => {
      const newState = {
        name: 'Test State',
        description: 'This is a test state',
      };

      try {
        const result = await createState(prisma, newState);
        expect(result).toHaveProperty('id');
        expect(result.name).toBe(newState.name);
        expect(result.description).toBe(newState.description);
      } catch (error) {
        console.error('Error creating state:', error);
        throw error;
      }
    });

    it('should throw an error if name is missing', async () => {
      const newState = {
        description: 'This is a test state',
      };

      try {
        await createState(prisma, newState);
        fail('Expected an error to be thrown');
      } catch (error) {
        expect(error).toBeInstanceOf(Error);
        expect(error.message).toContain('name is required');
      }
    });
  });

  describe('updateState', () => {
    it('should update an existing state', async () => {
      const newState = {
        name: 'Test State',
        description: 'This is a test state',
      };

      const createdState = await createState(prisma, newState);

      const updateData = {
        name: 'Updated State',
        description: 'This is an updated state',
      };

      try {
        const result = await updateState(prisma, createdState.id, updateData);
        expect(result).toHaveProperty('id');
        expect(result.name).toBe(updateData.name);
        expect(result.description).toBe(updateData.description);
      } catch (error) {
        console.error('Error updating state:', error);
        throw error;
      }
    });

    it('should throw an error if state does not exist', async () => {
      const updateData = {
        name: 'Updated State',
        description: 'This is an updated state',
      };

      try {
        await updateState(prisma, 'nonexistent-id', updateData);
        fail('Expected an error to be thrown');
      } catch (error) {
        expect(error).toBeInstanceOf(Error);
        expect(error.message).toContain('State not found');
      }
    });
  });

  describe('deleteState', () => {
    it('should delete an existing state', async () => {
      const newState = {
        name: 'Test State',
        description: 'This is a test state',
      };

      const createdState = await createState(prisma, newState);

      try {
        await deleteState(prisma, createdState.id);
        const result = await prisma.state.findUnique({
          where: { id: createdState.id },
        });
        expect(result).toBeNull();
      } catch (error) {
        console.error('Error deleting state:', error);
        throw error;
      }
    });

    it('should throw an error if state does not exist', async () => {
      try {
        await deleteState(prisma, 'nonexistent-id');
        fail('Expected an error to be thrown');
      } catch (error) {
        expect(error).toBeInstanceOf(Error);
        expect(error.message).toContain('State not found');
      }
    });
  });
});