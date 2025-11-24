import { createOpenAI } from '@ai-sdk/openai';

export const modelName = process.env.AI_MODEL_NAME || 'qwen3';

export const openai = createOpenAI({
    baseURL: process.env.AI_API_BASE || 'http://localhost:11434/v1',
    apiKey: process.env.AI_API_KEY || 'ollama',
});
