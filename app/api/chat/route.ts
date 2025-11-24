import {
    convertToModelMessages,
    generateObject,
    validateUIMessages,
} from 'ai';
import { z } from 'zod';
import { conversationAgent, taskAgent } from '@/lib/agents';
import { openai, modelName } from '@/lib/openai';

export const maxDuration = 30;

export async function POST(req: Request) {
    try {
        const { messages } = await req.json();

        const uiMessages = await validateUIMessages({
            messages: Array.isArray(messages) ? messages : [],
        });

        const classification = await generateObject({
            model: openai.chat(modelName),
            system: `You are a router. Route user intent to either "task" (create, update, list, complete tasks) or "conversation" (general chat).
- Pick "task" only when the user clearly wants to add, edit, delete, complete, or list tasks.
- Otherwise pick "conversation".`,
            schema: z.object({
                route: z.enum(['task', 'conversation']),
                reasoning: z.string(),
            }),
            messages: convertToModelMessages(uiMessages),
        });

        const routeChoice = classification.object.route;

        if (routeChoice === 'task') {
            return taskAgent.stream({prompt: uiMessages});
        }

        return conversationAgent.respond({ messages: uiMessages });
    } catch (error) {
        console.error('AI Error:', error);
        return new Response('Error communicating with the AI service.', { status: 500 });
    }
}



