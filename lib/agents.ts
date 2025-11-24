import {
    Experimental_Agent as Agent,
    stepCountIs,
} from 'ai';
import { openai, modelName } from '@/lib/openai';
import { taskTools } from '@/lib/tools/task-tools';

export const conversationAgent = new Agent({
    model: openai.chat(modelName),
    system: 'You are a concise, friendly conversational agent. Keep replies short and clear.',
    stopWhen: stepCountIs(4),
});

export const taskAgent = new Agent({
    model: openai.chat(modelName),
    system: `You are a task manager. Use tools to create, update, complete, or list tasks.
- Write concise confirmations.
- When unsure, ask for a quick clarification.`,
    tools: taskTools,
    stopWhen: stepCountIs(12),
});
