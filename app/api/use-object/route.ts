import { streamObject } from 'ai';
import {createOpenAICompatible} from '@ai-sdk/openai-compatible'
import { notificationSchema } from '../chat/schema';

export const maxDuration = 30;

const openai = createOpenAICompatible({
    baseURL: 'https://text.pollinations.ai/openai',
    apiKey: "nZArNcLwzU6opnbw",
    name: "azure-openai",
    headers: {
        "api-key": "nZArNcLwzU6opnbw",
        "api-version": "2023-06-01-preview",
        "api-base": 'https://text.pollinations.ai/openai',
    },
})

export async function POST(req: Request) {
  const context = await req.json();

  const result = streamObject({
    model: openai('openai'),
    schema: notificationSchema,
    prompt:
      `Generate 3 notifications for a messages app in this context:` + context,
  });

  return result.toTextStreamResponse();
}