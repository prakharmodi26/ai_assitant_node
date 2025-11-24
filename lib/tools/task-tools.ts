import { tool } from 'ai';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';

export const taskTools = {
    createTask: tool({
        description: 'Create a new task in task_main.',
        inputSchema: z.object({
            title: z.string().describe('Short task title'),
            description: z.string().optional().describe('Additional details'),
            dueDate: z.string().optional().describe('ISO date string, optional'),
        }),
        execute: async ({ title, description, dueDate }) => {
            const task = await prisma.taskMain.create({
                data: {
                    title,
                    description: description ?? null,
                    dueDate: dueDate ? new Date(dueDate) : null,
                },
            });
            return { taskId: task.id, status: 'created' };
        },
    }),
    updateTask: tool({
        description: 'Update an existing task in task_main.',
        inputSchema: z.object({
            id: z.string().describe('Task ID to update'),
            title: z.string().optional().describe('Short task title'),
            description: z.string().optional(),
            dueDate: z.string().optional().describe('ISO date'),
        }),
        execute: async ({ id, title, description, dueDate }) => {
            const task = await prisma.taskMain.update({
                where: { id },
                data: {
                    title: title ?? undefined,
                    description: description ?? undefined,
                    dueDate: dueDate ? new Date(dueDate) : undefined,
                },
            });
            return { taskId: task.id, status: 'updated' };
        },
    }),
    completeTask: tool({
        description: 'Mark a task complete: move from task_main to task_completed. If user says to delete a task, use this tool to move the task to TaskCompleted table',
        inputSchema: z.object({
            id: z.string().describe('Task ID to complete'),
            notes: z.string().optional().describe('Optional completion notes'),
        }),
        execute: async ({ id, notes }) => {
            const existing = await prisma.taskMain.findUnique({ where: { id } });
            if (!existing) {
                return { status: 'not_found', taskId: id };
            }
            await prisma.$transaction([
                prisma.taskMain.delete({ where: { id } }),
                prisma.taskCompleted.create({
                    data: {
                        title: existing.title,
                        description: existing.description,
                        dueDate: existing.dueDate,
                        notes: notes ?? null,
                        originalId: existing.id,
                    },
                }),
            ]);
            return { taskId: id, status: 'completed' };
        },
    }),
    listTasks: tool({
        description: 'List active tasks in task_main.',
        inputSchema: z.object({}),
        execute: async () => {
            const tasks = await prisma.taskMain.findMany({
                orderBy: { createdAt: 'desc' },
                take: 20,
            });
            return { tasks };
        },
    }),
};
