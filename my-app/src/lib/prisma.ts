import { PrismaClient } from '@prisma/client';

/**
 * Prisma客户端单例模式
 * 在开发环境中避免创建多个客户端实例
 */

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma = globalForPrisma.prisma ?? new PrismaClient({
  log: ['query', 'error', 'warn'],
});

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;